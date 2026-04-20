import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import {
  initialAccountSession,
  readAccountSession,
  writeAccountSession,
} from '../lib/accountSession';
import {
  formatCurrency,
  formatOrderDate,
  getPaymentMethodLabel,
} from '../lib/storefront';

interface AccountLocationState {
  returnTo?: string;
  intent?: 'checkout';
}

export default function Account() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderHistory, guestOrderHistory } = useShop();
  const [isAuthMode, setIsAuthMode] = useState<'login' | 'register'>('login');
  const [session, setSession] = useState(readAccountSession());
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdatingOrders, setIsUpdatingOrders] = useState(false);
  const [ordersLastUpdated, setOrdersLastUpdated] = useState('Just now');
  const [showAllOrders, setShowAllOrders] = useState(false);

  const isLoggedIn = session.isLoggedIn;
  const isGuest = session.isGuest;
  const locationState = (location.state as AccountLocationState | null) ?? null;
  const checkoutReturnTo = locationState?.returnTo;
  const hasCheckoutIntent = locationState?.intent === 'checkout';

  useEffect(() => {
    writeAccountSession(session);
  }, [session]);

  useEffect(() => {
    if (isLoggedIn && (isGuest ? guestOrderHistory.length : orderHistory.length)) {
      setOrdersLastUpdated('Just now');
    }
  }, [guestOrderHistory.length, isGuest, isLoggedIn, orderHistory.length]);

  useEffect(() => {
    setShowAllOrders(false);
  }, [guestOrderHistory.length, isGuest, isLoggedIn, orderHistory.length]);

  const finishAuth = (checkoutMode: 'account' | 'guest') => {
    setIsLoading(false);

    if (checkoutMode === 'account') {
      setSession({ isLoggedIn: true, isGuest: false });
    } else {
      setSession({ isLoggedIn: true, isGuest: true });
    }

    if (checkoutReturnTo) {
      navigate(checkoutReturnTo, {
        replace: true,
        state: { checkoutUserMode: checkoutMode },
      });
    }
  };

  const handleFakeLogin = (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    window.setTimeout(() => finishAuth('account'), 1200);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    window.setTimeout(() => finishAuth('account'), 1500);
  };

  const handleGuestContinue = () => {
    setIsLoading(true);
    window.setTimeout(() => finishAuth('guest'), 1000);
  };

  const handleLogout = () => {
    setSession(initialAccountSession);
  };

  const handleUpdateOrders = () => {
    setIsUpdatingOrders(true);
    window.setTimeout(() => {
      setIsUpdatingOrders(false);
      const now = new Date();
      setOrdersLastUpdated(
        `Today at ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      );
    }, 1000);
  };

  const activeOrderHistory = useMemo(() => {
    if (!isLoggedIn) {
      return [];
    }

    return (isGuest ? guestOrderHistory : orderHistory).slice().sort((left, right) => {
      return (
        new Date(right.placedAt).getTime() - new Date(left.placedAt).getTime()
      );
    });
  }, [guestOrderHistory, isGuest, isLoggedIn, orderHistory]);

  const mappedOrders = useMemo(
    () =>
      activeOrderHistory.map((order) => ({
        id: `#${order.orderNumber}`,
        date: formatOrderDate(order.placedAt),
        status: order.status,
        total: formatCurrency(order.total),
        checkoutMode:
          order.checkoutMode === 'account' ? 'Synced to account' : 'Guest checkout',
        orderAccess:
          order.checkoutMode === 'account'
            ? 'Synced'
            : 'Visible only in Guest Access',
        orderAccessIcon:
          order.checkoutMode === 'account' ? 'cloud_done' : 'devices',
        paymentMethod: getPaymentMethodLabel(order.paymentMethod),
        items: order.items.map((item) => `${item.title} x${item.quantity}`),
      })),
    [activeOrderHistory],
  );

  const displayedOrders = showAllOrders ? mappedOrders : mappedOrders.slice(0, 3);
  const hasMoreOrders = mappedOrders.length > 3;
  const emptyOrdersTitle = isLoggedIn
    ? isGuest
      ? 'No guest orders on this device yet'
      : 'No synced orders yet'
    : 'Sign in or continue as guest';
  const emptyOrdersDescription = isLoggedIn
    ? isGuest
      ? 'Guest orders stay local to this device and appear here only while Guest Access is active.'
      : 'Once you complete a checkout with your account, the order will appear here automatically.'
    : 'Orders are hidden until you enter with your account or continue as a guest.';
  const updateOrdersLabel = isGuest ? 'Refresh Guest Orders' : 'Update Orders';
  const updatingOrdersLabel = isGuest
    ? 'Refreshing guest orders...'
    : 'Syncing account orders...';

  return (
    <div className="flex-grow pt-6 md:pt-8 pb-12 px-6 lg:px-12 bg-surface min-h-[80vh] relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-0 right-[10%] w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-[10%] w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 border-b border-outline-variant/30 pb-4">
          <div>
            <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">
              {isLoggedIn ? (isGuest ? 'Welcome' : 'Welcome Back') : 'Account Gateway'}
            </span>
            <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface">
              {isLoggedIn ? (isGuest ? 'Guest User' : 'Viscous Member') : 'Your Space'}
            </h1>
            {hasCheckoutIntent && (
              <p className="font-body text-on-surface-variant mt-3">
                Sign in now to sync the pending checkout to your account, or continue as guest and return to payment.
              </p>
            )}
          </div>
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="mt-4 md:mt-0 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Sign Out
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1 space-y-6">
            {isLoggedIn ? (
              <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm sticky top-32">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <span className="material-symbols-outlined text-3xl">workspace_premium</span>
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-lg text-on-surface">{isGuest ? 'Guest Access' : 'Gold Tier'}</h3>
                    <p className="text-sm text-on-surface-variant">{isGuest ? 'Orders remain visible on this device' : 'Orders sync to your account history'}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <Link to="/account" className="flex items-center justify-between text-primary font-bold w-full transition-colors group">
                    <span>Order History</span>
                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </Link>
                  <Link to="/account" className="flex items-center justify-between text-on-surface-variant hover:text-primary transition-colors group">
                    <span>Saved Addresses</span>
                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </Link>
                  <Link to="/account" className="flex items-center justify-between text-on-surface-variant hover:text-primary transition-colors group">
                    <span>Account Details</span>
                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="w-full bg-surface-container-lowest p-6 md:p-8 rounded-[2rem] shadow-[0_24px_64px_rgba(27,28,26,0.08)] border border-outline-variant/30 sticky top-32">
                <div className="text-center mb-6">
                  <h2 className="font-headline text-2xl font-extrabold text-on-surface mb-2 tracking-tight">
                    {isAuthMode === 'login' ? 'Sign In' : 'Create Account'}
                  </h2>
                  <p className="font-body text-on-surface-variant text-xs">
                    {isAuthMode === 'login' ? 'Access your golden elixirs.' : 'Join for premium wellness access.'}
                  </p>
                </div>

                <div className="flex bg-surface-container-low rounded-xl p-1 mb-6">
                  <button
                    onClick={() => setIsAuthMode('login')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${isAuthMode === 'login' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setIsAuthMode('register')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${isAuthMode === 'register' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    Register
                  </button>
                </div>

                <form onSubmit={handleFakeLogin} className="space-y-4">
                  {isAuthMode === 'register' && (
                    <div>
                      <input
                        type="text"
                        required
                        className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body"
                        placeholder="Full Name"
                      />
                    </div>
                  )}
                  <div>
                    <input
                      type="email"
                      required
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body"
                      placeholder="Email Address"
                    />
                  </div>
                  <div>
                    <input
                      type="password"
                      required
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body"
                      placeholder="Password"
                    />
                  </div>

                  {isAuthMode === 'register' && (
                    <div>
                      <input
                        type="password"
                        required
                        className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body"
                        placeholder="Confirm Password"
                      />
                    </div>
                  )}

                  {isAuthMode === 'login' && (
                    <div className="flex justify-end">
                      <button type="button" className="text-[10px] text-primary font-bold hover:underline">Forgot password?</button>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary text-on-primary py-3 rounded-xl font-bold font-headline mt-1 hover:bg-[#b07d1c] transition-colors shadow-md flex items-center justify-center disabled:opacity-70 text-sm"
                  >
                    {isLoading ? (
                      <span className="material-symbols-outlined animate-spin text-white text-lg">progress_activity</span>
                    ) : (
                      isAuthMode === 'login' ? 'Sign In' : 'Create Account'
                    )}
                  </button>
                </form>

                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-outline-variant/30"></div>
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Or</span>
                  <div className="flex-1 h-px bg-outline-variant/30"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleGoogleAuth}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 bg-surface border border-outline-variant/40 text-on-surface py-2.5 rounded-xl font-semibold hover:bg-surface-container transition-colors disabled:opacity-50 text-xs"
                  >
                    <img src="https://lh3.googleusercontent.com/COxitqgJr1sJnIDe8-jiKhxDx1FrYbtRHKJ9z_hELisAlapwE9LUPh6fcXIfb5vwpbMl4xl9H9TRFPc5NOO8Sb3VSgIBrfRYvW6cUA" alt="Google" className="w-4 h-4 object-contain" />
                    Google
                  </button>

                  <button
                    type="button"
                    onClick={handleGuestContinue}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 bg-surface text-primary border border-primary/20 py-2.5 rounded-xl font-semibold hover:bg-primary/5 transition-colors disabled:opacity-50 text-xs"
                  >
                    <span className="material-symbols-outlined text-[16px]">person_check</span>
                    Guest
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-headline text-2xl font-bold text-on-surface">My Orders</h2>
              <button
                onClick={handleUpdateOrders}
                disabled={isUpdatingOrders}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-outline/30 text-sm font-bold text-on-surface hover:bg-surface-container transition-colors disabled:opacity-50"
              >
                <span className={`material-symbols-outlined text-[18px] ${isUpdatingOrders ? 'animate-spin' : ''}`}>sync</span>
                {isUpdatingOrders ? 'Updating...' : updateOrdersLabel}
              </button>
            </div>

            {isUpdatingOrders ? (
              <div className="w-full flex-col flex items-center justify-center py-20 bg-surface-container-low rounded-2xl border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary text-4xl animate-spin mb-4">progress_activity</span>
                <p className="text-on-surface-variant animate-pulse">{updatingOrdersLabel}</p>
              </div>
            ) : mappedOrders.length ? (
              <div className="space-y-6">
                {displayedOrders.map((order) => (
                  <div key={order.id} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col sm:flex-row justify-between gap-6 group hover:shadow-md transition-shadow">
                    <div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-headline font-bold text-lg">{order.id}</h3>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                          order.status === 'Delivered' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-primary/10 text-primary'
                        }`}>
                          {order.status}
                        </span>
                        <span className="text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider bg-surface-container text-on-surface-variant">
                          {order.checkoutMode}
                        </span>
                      </div>
                      <p className="text-sm text-on-surface-variant mb-2">Placed on {order.date}</p>
                      <p className="text-sm text-on-surface-variant mb-4">Payment: {order.paymentMethod}</p>
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item, index) => (
                          <span key={index} className="text-xs bg-surface-container px-3 py-1.5 rounded-md text-on-surface-variant border border-outline-variant/50">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end justify-between">
                      <span className="font-headline font-bold text-xl text-primary">{order.total}</span>
                      <span className="flex items-center gap-1 text-sm font-bold text-on-surface-variant mt-4 sm:mt-0">
                        {order.orderAccess}
                        <span className="material-symbols-outlined text-[16px]">{order.orderAccessIcon}</span>
                      </span>
                    </div>
                  </div>
                ))}
                {hasMoreOrders && !showAllOrders && (
                  <button
                    className="mx-auto flex items-center gap-2 rounded-full border border-outline/30 px-5 py-2.5 text-sm font-bold text-on-surface hover:bg-surface-container transition-colors"
                    onClick={() => setShowAllOrders(true)}
                    type="button"
                  >
                    Show More
                    <span className="material-symbols-outlined text-[18px]">expand_more</span>
                  </button>
                )}
                <p className="text-xs text-center text-on-surface-variant/70 mt-6">Last updated: {ordersLastUpdated}</p>
              </div>
            ) : (
              <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-10 text-center">
                <span className="material-symbols-outlined text-5xl text-primary mb-4">receipt_long</span>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-3">{emptyOrdersTitle}</h3>
                <p className="font-body text-on-surface-variant">
                  {emptyOrdersDescription}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
