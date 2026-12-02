import { useState, useEffect, useCallback, useRef } from 'react';

export function parseRoute(pathname = '/') {
  const path = String(pathname || '/').replace(/\/+$/, '') || '/';

  if (path === '/' || path === '/dashboard') {
    return { path, name: 'dashboard', tab: 'Home', title: 'Empire Overview', params: {} };
  }
  if (path === '/businesses') {
    return { path, name: 'businesses', tab: 'Business', title: 'Businesses', params: {} };
  }
  if (path === '/businesses/new') {
    return { path, name: 'businesses_new', tab: 'Business', title: 'Start a Business', params: {} };
  }
  if (path === '/businesses/mergers') {
    return { path, name: 'businesses_mergers', tab: 'Business', title: 'Business Mergers', params: {} };
  }
  if (path.startsWith('/businesses/')) {
    const businessId = decodeURIComponent(path.slice('/businesses/'.length));
    return { path, name: 'business_detail', tab: 'Business', title: 'Business Detail', params: { businessId } };
  }
  if (path === '/markets') {
    return { path, name: 'markets', tab: 'Invest', title: 'Markets', params: {} };
  }
  if (path.startsWith('/markets/stocks/')) {
    const symbol = decodeURIComponent(path.slice('/markets/stocks/'.length));
    return { path, name: 'market_detail', tab: 'Invest', title: 'Stock Detail', params: { category: 'stocks', symbol } };
  }
  if (path.startsWith('/markets/crypto/')) {
    const symbol = decodeURIComponent(path.slice('/markets/crypto/'.length));
    return { path, name: 'market_detail', tab: 'Invest', title: 'Crypto Detail', params: { category: 'crypto', symbol } };
  }
  if (path === '/properties') {
    return { path, name: 'properties', tab: 'Property', title: 'Real Estate', params: {} };
  }
  if (path === '/assets') {
    return { path, name: 'assets', tab: 'Assets', title: 'Luxury Assets', params: {} };
  }
  if (path === '/garage') {
    return { path, name: 'garage', tab: 'Assets', title: 'Showroom — Garage, Hangar & Marina', params: { category: 'cars' } };
  }
  if (path.startsWith('/garage/')) {
    const category = decodeURIComponent(path.slice('/garage/'.length));
    return { path, name: 'garage', tab: 'Assets', title: 'Showroom — Garage, Hangar & Marina', params: { category } };
  }
  if (path === '/auctions') {
    return { path, name: 'auctions', tab: 'Auctions', title: 'Asset Auctions', params: {} };
  }
  if (path === '/auctions/mine') {
    return { path, name: 'auctions_mine', tab: 'Auctions', title: 'My Auctions & Bids', params: {} };
  }
  if (path.startsWith('/auctions/')) {
    const auctionId = decodeURIComponent(path.slice('/auctions/'.length));
    return { path, name: 'auction_detail', tab: 'Auctions', title: 'Auction Detail', params: { auctionId } };
  }
  if (path === '/finance') {
    return { path, name: 'finance', tab: 'Home', title: 'Financials & Banking', params: {} };
  }
  if (path === '/empire') {
    return { path, name: 'empire', tab: 'Home', title: 'R&D & Missions', params: {} };
  }
  if (path === '/map') {
    return { path, name: 'map', tab: 'Home', title: 'Global Empire Map', params: {} };
  }
  if (path === '/leaderboard') {
    return { path, name: 'leaderboard', tab: 'Home', title: 'Global Leaderboard', params: {} };
  }
  if (path.startsWith('/players/')) {
    const rest = path.slice('/players/'.length);
    const scIdx = rest.indexOf('/showcase');
    if (scIdx > 0) {
      const username = decodeURIComponent(rest.slice(0, scIdx));
      const catPart = rest.slice(scIdx + '/showcase'.length).replace(/^\/+/, '');
      const category = catPart ? decodeURIComponent(catPart) : 'cars';
      return { path, name: 'player_profile', tab: 'Home', title: `${username} — Verified Showcase`, params: { username, showcaseCategory: category, verifiedShowcase: true } };
    }
    const username = decodeURIComponent(rest);
    return { path, name: 'player_profile', tab: 'Home', title: `${username} — Profile`, params: { username } };
  }
  if (path === '/profile') {
    return { path, name: 'profile', tab: 'Profile', title: 'Player Profile', params: {} };
  }
  if (path === '/feedback') {
    return { path, name: 'feedback', tab: 'Home', title: 'Feedback & Support', params: {} };
  }
  if (path === '/admin/feedback') {
    return { path, name: 'admin_feedback', tab: 'Admin', title: 'Admin Feedback Inbox', params: {} };
  }

  return { path, name: 'not_found', tab: 'Home', title: 'Page Not Found', params: {} };
}

export function useRoute() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [direction, setDirection] = useState('tab');
  const scrollMap = useRef(new Map());

  useEffect(() => {
    const onPop = () => {
      setDirection('back');
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname === to) return;
    const prevPath = window.location.pathname;
    scrollMap.current.set(prevPath, window.scrollY || 0);
    const prevDepth = prevPath.split('/').filter(Boolean).length;
    const nextDepth = String(to).split('/').filter(Boolean).length;
    setDirection(nextDepth > prevDepth ? 'forward' : nextDepth < prevDepth ? 'back' : 'tab');
    window.history[replace ? 'replaceState' : 'pushState'](null, '', to);
    setPathname(to);
    const savedY = scrollMap.current.get(to);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: nextDepth <= prevDepth && savedY ? savedY : 0, behavior: 'auto' });
    });
  }, []);

  return { route: parseRoute(pathname), navigate, direction };
}
