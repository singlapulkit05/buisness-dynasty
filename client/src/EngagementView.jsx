import React, { useState, useEffect } from 'react';
import { money } from '../../shared/format.js';
import { netWorth } from '../../shared/engine.js';
import { RESEARCH_NODES, evaluateAchievements } from '../../shared/engagement.js';
import { api } from './storage.js';
import { AnimatedProgressBar } from './components/animated/AnimatedPrimitives.jsx';

const dur = ms => {
  const n = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(n / 3600), Math.floor((n % 3600) / 60), n % 60].map(x => String(x).padStart(2, '0')).join(':');
};

export default function EngagementView({ s, c, online, act, onBack, onOpenProfile, initialTab = 'research', liveQuotes = null, reservedCash = 0 }) {
  const [sub, setSub] = useState(initialTab);
  const [leaders, setLeaders] = useState([]);
  const [lbErr, setLbErr] = useState('');
  const [lbLoading, setLbLoading] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [searchBusy, setSearchBusy] = useState(false);
  const [network, setNetwork] = useState(null);
  const [netLoading, setNetLoading] = useState(false);

  const nwNum = Number(netWorth(s, c, { liveQuotes, reservedCash }));
  const achs = evaluateAchievements(s, c, nwNum);
  const completedResearch = new Set(s.research?.completed || []);
  const activeResearch = s.research?.active;
  const notifs = s.notifications || [];
  const unreadCount = notifs.filter(n => !n.read).length;

  useEffect(() => {
    if (sub === 'leaderboard' && online) {
      setLbLoading(true);
      setLbErr('');
      api('/leaderboard')
        .then(setLeaders)
        .catch(e => setLbErr(e.message))
        .finally(() => setLbLoading(false));
    } else if (sub === 'network' && online) {
      setNetLoading(true);
      api('/social/network')
        .then(setNetwork)
        .catch(e => setLbErr(e.message))
        .finally(() => setNetLoading(false));
    }
  }, [sub, online]);

  return (
    <div className="finance-dash">
      <div className="line category-bar">
        <button className="secondary small" onClick={onBack}>← Home</button>
        <span className="eyebrow">EMPIRE HUB</span>
      </div>

      <div className="detail-tabs">
        <button className={sub === 'research' ? 'active' : ''} onClick={() => setSub('research')}>Research</button>
        <button className={sub === 'achievements' ? 'active' : ''} onClick={() => setSub('achievements')}>Missions</button>
        <button className={sub === 'leaderboard' ? 'active' : ''} onClick={() => setSub('leaderboard')}>Leaderboard</button>
        <button className={sub === 'network' ? 'active' : ''} onClick={() => setSub('network')}>Watchlist &amp; Rivals</button>
        <button className={sub === 'alerts' ? 'active' : ''} onClick={() => setSub('alerts')}>Alerts{unreadCount > 0 ? ` (${unreadCount})` : ''}</button>
      </div>

      {sub === 'research' && (
        <>
          <section className="card-networth">
            <span className="eyebrow">R&amp;D TECHNOLOGY TREE</span>
            <h2>{completedResearch.size} / {RESEARCH_NODES.length} Unlocked</h2>
            {activeResearch ? (
              <p className="green" style={{ marginTop: 6 }}>
                Researching <b>{RESEARCH_NODES.find(n => n.id === activeResearch.id)?.name}</b> · {dur(activeResearch.end - s.at)}
              </p>
            ) : (
              <p className="muted" style={{ marginTop: 6 }}>Select a technology node below to boost efficiency and revenue across your empire.</p>
            )}
          </section>

          {RESEARCH_NODES.map(node => {
            const unlocked = completedResearch.has(node.id);
            const inProg = activeResearch?.id === node.id;
            const reqsMet = node.requires.every(r => completedResearch.has(r));
            const canAfford = Number(s.cash) >= node.cost;
            return (
              <section key={node.id} className={`upgrade-preview-card ${inProg ? 'research-node-active' : ''}`}>
                <div className="line">
                  <div>
                    <span className="eyebrow">{unlocked ? 'UNLOCKED' : inProg ? 'IN PROGRESS' : 'TECHNOLOGY'}</span>
                    <h3>{node.name}</h3>
                  </div>
                  <span className={unlocked ? 'badge-premium' : 'tag'}>{unlocked ? '✓ DONE' : money(node.cost)}</span>
                </div>
                <p className="muted">{node.desc}</p>
                {node.requires.length > 0 && (
                  <p className="muted" style={{ fontSize: 12 }}>
                    Requires: {node.requires.map(r => RESEARCH_NODES.find(k => k.id === r)?.name || r).join(', ')}
                  </p>
                )}
                {!unlocked && !inProg && (
                  <button
                    disabled={!!activeResearch || !reqsMet || !canAfford}
                    onClick={() => act({ type: 'startResearch', item: node.id })}
                  >
                    {!reqsMet ? 'Prerequisites locked' : !canAfford ? `Need ${money(node.cost - Number(s.cash))}` : `Start Research · ${dur(node.duration)}`}
                  </button>
                )}
              </section>
            );
          })}
        </>
      )}

      {sub === 'achievements' && (
        <>
          <section className="card-networth">
            <span className="eyebrow">ACHIEVEMENTS &amp; MILESTONES</span>
            <h2>{achs.filter(a => a.claimed).length} / {achs.length} Claimed</h2>
          </section>
          {achs.map(a => (
            <section key={a.id}>
              <div className="line">
                <div>
                  <h3>{a.title}</h3>
                  <p className="muted" style={{ margin: '2px 0 6px' }}>{a.desc}</p>
                </div>
                <span className={a.claimed ? 'badge-premium' : a.done ? 'green' : 'tag'}>
                  {a.claimed ? '✓ Claimed' : `+${money(a.rewardCash)}`}
                </span>
              </div>
              <AnimatedProgressBar max={a.target} value={a.cur} barClass={a.claimed || a.done ? 'bar-green' : 'bar-blue'} label={a.title} />
              <div className="line muted" style={{ fontSize: 12, marginTop: 4 }}>
                <span>{a.cur.toLocaleString()} / {a.target.toLocaleString()}</span>
                {a.done && !a.claimed && (
                  <button className="small" onClick={() => act({ type: 'claimAchievement', item: a.id })}>Claim Reward</button>
                )}
              </div>
            </section>
          ))}
        </>
      )}

      {sub === 'leaderboard' && (
        <>
          <section>
            <span className="eyebrow">PLAYER DISCOVERY</span>
            <h3>Find a Player</h3>
            <form className="coupon-form" onSubmit={async e => {
              e.preventDefault();
              if (!online || searchQ.trim().length < 2) return;
              setSearchBusy(true);
              try {
                const res = await api('/players/search?q=' + encodeURIComponent(searchQ.trim()));
                setSearchResults(res.items || []);
              } catch (err) { setLbErr(err.message); } finally { setSearchBusy(false); }
            }}>
              <input type="search" minLength={2} placeholder="Search username (2+ chars)…" value={searchQ} onChange={e => setSearchQ(e.target.value)} />
              <button className="small" disabled={!online || searchBusy || searchQ.trim().length < 2}>{searchBusy ? '…' : 'Search'}</button>
            </form>
            {searchResults && (
              <div style={{ marginTop: 8 }}>
                {searchResults.length === 0 ? <p className="muted">No matching players found.</p> : searchResults.map(p => (
                  <div key={p.username} className="profile-kv" style={{ alignItems: 'center', cursor: onOpenProfile ? 'pointer' : 'default' }} onClick={() => onOpenProfile && onOpenProfile(p.username)}>
                    <div>
                      <strong>{p.username} {p.premium ? '◆' : ''}</strong>
                      <div className="muted" style={{ fontSize: 12 }}>Lv {p.level}</div>
                    </div>
                    <strong className="green">{p.netWorth !== null ? money(p.netWorth) : 'Private'} ›</strong>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <span className="eyebrow">GLOBAL RANKINGS</span>
            <h3>Top Cloud Empires</h3>
            {!online && <p className="muted">Connect to the internet to view global player rankings.</p>}
            {online && lbLoading && <p className="muted">Loading rankings…</p>}
            {lbErr && <p className="negative">{lbErr}</p>}
            {online && !lbLoading && leaders.map((p, idx) => (
              <div key={p.username} className="profile-kv" style={{ alignItems: 'center', cursor: onOpenProfile ? 'pointer' : 'default' }} onClick={() => onOpenProfile && onOpenProfile(p.username)}>
                <div>
                  <strong>#{idx + 1} {p.username} {p.premium ? '◆' : ''}</strong>
                  <div className="muted" style={{ fontSize: 12 }}>Lv {p.level} · {p.businesses} businesses · {p.achievements} badges</div>
                </div>
                <strong className="green">{p.netWorth !== null ? money(p.netWorth) : 'Private'} ›</strong>
              </div>
            ))}
          </section>
        </>
      )}

      {sub === 'network' && (
        <>
          <section className="card-networth">
            <span className="eyebrow">SOCIAL WATCHLIST &amp; RIVALRIES</span>
            <h2>{network ? `${network.followerCount} Followers` : 'My Network'}</h2>
            {!online && <p className="muted">Connect online to view followed empires and active rivalries.</p>}
            {online && netLoading && <p className="muted">Loading network…</p>}
          </section>
          {online && network && (
            <div className="desktop-grid-2">
              <section>
                <span className="eyebrow">FOLLOWED EMPIRES ({network.following.length})</span>
                {network.following.length === 0 ? <p className="muted">Not following anyone yet. Open any player from the Leaderboard to follow them.</p> : network.following.map(p => (
                  <div key={p.username} className="profile-kv" style={{ cursor: onOpenProfile ? 'pointer' : 'default' }} onClick={() => onOpenProfile && onOpenProfile(p.username)}>
                    <div>
                      <strong>{p.displayName || p.username}</strong> {p.isMutual && <span className="badge-premium">MUTUAL</span>}
                      <div className="muted" style={{ fontSize: 12 }}>@{p.username} · Lv {p.level} · {p.rank}</div>
                    </div>
                    <strong className="green">{p.netWorth !== null ? money(p.netWorth) : 'Private'} ›</strong>
                  </div>
                ))}
              </section>
              <section>
                <span className="eyebrow">TRACKED RIVALS ({network.rivals.length}/10)</span>
                {network.rivals.length === 0 ? <p className="muted">No rivals declared yet. Visit a player profile to declare a friendly rivalry and compare stats.</p> : network.rivals.map(p => (
                  <div key={p.username} className="profile-kv" style={{ cursor: onOpenProfile ? 'pointer' : 'default' }} onClick={() => onOpenProfile && onOpenProfile(p.username)}>
                    <div>
                      <strong>⚔️ {p.displayName || p.username}</strong>
                      <div className="muted" style={{ fontSize: 12 }}>@{p.username} · Lv {p.level} · {p.rank}</div>
                    </div>
                    <strong className="green">{p.netWorth !== null ? money(p.netWorth) : 'Private'} ›</strong>
                  </div>
                ))}
              </section>
            </div>
          )}
        </>
      )}

      {sub === 'alerts' && (
        <section>
          <div className="line">
            <div>
              <span className="eyebrow">ACTIVITY CENTRE</span>
              <h3>Notifications</h3>
            </div>
            {unreadCount > 0 && (
              <button className="secondary small" onClick={() => act({ type: 'markNotifsRead' })}>Mark all read</button>
            )}
          </div>
          {notifs.length === 0 && <p className="muted">No notifications yet. Completed research, mergers, and milestones appear here.</p>}
          {notifs.map(n => (
            <div key={n.id} className="profile-kv" style={{ opacity: n.read ? 0.7 : 1 }}>
              <div>
                <strong>{n.title}</strong>
                <div className="muted" style={{ fontSize: 12 }}>{n.detail} · {new Date(n.at).toLocaleString()}</div>
              </div>
              {!n.read && <span className="tag">NEW</span>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
