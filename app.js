(function () {
      // ============================================================
      // STEP 3: PASTE YOUR SUPABASE PROJECT CREDENTIALS HERE
      // (Found in Supabase Dashboard -> Project Settings -> API)
      // ============================================================
      const DEFAULT_SUPABASE_URL = (window.AJI_CONFIG && window.AJI_CONFIG.SUPABASE_URL) || 'YOUR_SUPABASE_URL';
      const DEFAULT_SUPABASE_ANON_KEY = (window.AJI_CONFIG && window.AJI_CONFIG.SUPABASE_ANON_KEY) || 'YOUR_SUPABASE_ANON_KEY';

      const CONFIG_STORAGE_KEY = 'aji_nt3awno_supabase_cfg_v1';
      const DEMO_STORAGE_KEY = 'aji_nt3awno_state_v1';

      const CATEGORIES = [
        { id: 'all', label: 'All', icon: 'layout-grid', badge: 'bg-stone-100 text-stone-700' },
        { id: 'moving', label: 'Moving & Errands', icon: 'package', badge: 'bg-orange-100 text-orange-800' },
        { id: 'tech', label: 'Repairs & Tech', icon: 'wrench', badge: 'bg-teal-100 text-teal-800' },
        { id: 'tutoring', label: 'Tutoring & Study', icon: 'book-open', badge: 'bg-indigo-100 text-indigo-800' },
        { id: 'rides', label: 'Rides & Delivery', icon: 'car', badge: 'bg-sky-100 text-sky-800' },
        { id: 'borrow', label: 'Borrowing', icon: 'toolbox', badge: 'bg-amber-100 text-amber-800' },
        { id: 'home', label: 'Home & Garden', icon: 'sprout', badge: 'bg-emerald-100 text-emerald-800' },
        { id: 'other', label: 'Other', icon: 'sparkles', badge: 'bg-purple-100 text-purple-800' }
      ];

      const URGENCY_META = {
        urgent: { label: 'Urgent', dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 border-red-200', rank: 3 },
        soon: { label: 'This week', dot: 'bg-amber-500', badge: 'bg-amber-50 text-amber-800 border-amber-200', rank: 2 },
        flexible: { label: 'Flexible', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-800 border-emerald-200', rank: 1 }
      };

      function hoursAgo(h) {
        return Date.now() - h * 60 * 60 * 1000;
      }

      const DEFAULT_REQUESTS = [
        {
          id: 'req-101',
          title: 'Need a hand moving a sofa to the 3rd floor',
          category: 'moving',
          urgency: 'urgent',
          description: 'Just moved into a small apartment near Twin Center. I have a 3-seater sofa and two boxes that are too heavy to carry alone. Takes about 20 minutes — mint tea and msemen waiting for anyone who can help!',
          author: 'Hamza E.',
          location: 'Maarif, Casablanca',
          contactMethod: 'whatsapp',
          contactValue: '+212 661 24 88 19',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(2),
          offers: [
            {
              id: 'off-1',
              name: 'Tariq M.',
              contact: '+212 652 90 11 43',
              message: 'Salam Hamza! I live two streets away and I am free after 6:30 PM today.',
              isMine: false,
              createdAt: hoursAgo(1)
            }
          ]
        },
        {
          id: 'req-102',
          title: 'Can someone lend a cordless drill for one afternoon?',
          category: 'borrow',
          urgency: 'soon',
          description: 'Putting up three floating shelves and a wall mirror. I already have the screws and wall plugs — just need a drill for 2–3 hours this weekend. Happy to leave my ID or a deposit.',
          author: 'Salma K.',
          location: 'Bourgogne, Casablanca',
          contactMethod: 'whatsapp',
          contactValue: '+212 670 43 12 90',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(5),
          offers: []
        },
        {
          id: 'req-103',
          title: 'Help fixing a slow laptop before university exams',
          category: 'tech',
          urgency: 'urgent',
          description: 'My Windows laptop freezes every time I open PDFs and my browser. Probably needs cleanup or SSD check. I am a 2nd-year economics student and can meet at a café near Oasis station.',
          author: 'Amina B.',
          location: 'Oasis, Casablanca',
          contactMethod: 'email',
          contactValue: 'amina.benali.demo@example.com',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(8),
          offers: [
            {
              id: 'off-2',
              name: 'Karim L.',
              contact: 'karim.it.demo@example.com',
              message: 'I can bring a bootable USB and check your drive health tomorrow afternoon.',
              isMine: false,
              createdAt: hoursAgo(4)
            },
            {
              id: 'off-3',
              name: 'Nadia O.',
              contact: '+212 611 77 32 05',
              message: 'If it just needs a RAM/SSD swap I have spare tools and can help you back up your notes first.',
              isMine: false,
              createdAt: hoursAgo(3)
            }
          ]
        },
        {
          id: 'req-104',
          title: 'Looking for someone to practice French conversation',
          category: 'tutoring',
          urgency: 'flexible',
          description: 'I have job interviews coming up next month and want to speak French more confidently. If anyone can chat for 45 minutes once or twice a week, I can help you with Python or Excel in return!',
          author: 'Mehdi R.',
          location: 'Hay Hassani, Casablanca',
          contactMethod: 'inapp',
          contactValue: '',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(19),
          offers: []
        },
        {
          id: 'req-105',
          title: 'Ride to Mohammed V Airport early Sunday morning',
          category: 'rides',
          urgency: 'soon',
          description: 'Flight leaves at 8:00 AM so I need to arrive around 6:00 AM. One carry-on bag only. Happy to chip in for fuel or split a taxi with another neighbor heading that way.',
          author: 'Zineb T.',
          location: 'Ain Diab, Casablanca',
          contactMethod: 'whatsapp',
          contactValue: '+212 645 19 60 72',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(27),
          offers: []
        },
        {
          id: 'req-106',
          title: 'Someone to water my balcony plants for 5 days',
          category: 'home',
          urgency: 'flexible',
          description: 'Traveling to Marrakech next week to visit family. Just 6 small pots on a ground-floor terrace. Thank you so much to everyone who offered — my neighbor Fatima is already taking care of them!',
          author: 'Omar S.',
          location: 'Gauthier, Casablanca',
          contactMethod: 'email',
          contactValue: 'omar.s.demo@example.com',
          status: 'helped',
          isMine: false,
          createdAt: hoursAgo(48),
          offers: [
            {
              id: 'off-4',
              name: 'Fatima Z.',
              contact: '+212 622 33 44 55',
              message: 'I live next door and love plants, happy to check on them every two days.',
              isMine: false,
              createdAt: hoursAgo(36)
            }
          ]
        }
      ];

      // Runtime Supabase client state
      let sb = null;
      let isLiveMode = false;
      let currentUser = null;
      let currentProfile = null;
      let realtimeChannel = null;
      let authMode = 'login'; // 'login' | 'signup'

      // App UI state
      let activeTab = 'all';
      let activeCategory = 'all';
      let activeStatus = 'all';
      let activeSort = 'newest';
      let searchQuery = '';
      let activeDetailId = null;
      let pendingDeleteId = null;
      let toastTimer = null;

      function loadDemoState() {
        try {
          const raw = localStorage.getItem(DEMO_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.requests)) return parsed;
          }
        } catch (e) {}
        return {
          requests: JSON.parse(JSON.stringify(DEFAULT_REQUESTS)),
          lastUserName: ''
        };
      }

      function saveDemoState() {
        try {
          localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
      }

      function loadSavedConfig() {
        // Hardcoded constants take priority if edited directly in the HTML file
        if (
          DEFAULT_SUPABASE_URL &&
          !DEFAULT_SUPABASE_URL.includes('YOUR_SUPABASE_URL') &&
          DEFAULT_SUPABASE_ANON_KEY &&
          !DEFAULT_SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY')
        ) {
          return { url: DEFAULT_SUPABASE_URL, key: DEFAULT_SUPABASE_ANON_KEY };
        }
        try {
          const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
          if (raw) {
            const cfg = JSON.parse(raw);
            if (cfg && cfg.url && cfg.key) return cfg;
          }
        } catch (e) {}
        return null;
      }

      function saveConfig(url, key) {
        try {
          localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify({ url, key }));
        } catch (e) {}
      }

      function clearConfig() {
        try {
          localStorage.removeItem(CONFIG_STORAGE_KEY);
        } catch (e) {}
      }

      let state = loadDemoState();

      // Utility helpers
      function escapeHtml(str) {
        return String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function getCategory(id) {
        return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
      }

      function timeAgo(ts) {
        const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
        if (diffSec < 60) return 'Just now';
        const diffMin = Math.floor(diffSec / 60);
        if (diffMin < 60) return diffMin + 'm ago';
        const diffHr = Math.floor(diffMin / 60);
        if (diffHr < 24) return diffHr + 'h ago';
        const diffDay = Math.floor(diffHr / 24);
        return diffDay === 1 ? '1d ago' : diffDay + 'd ago';
      }

      function initials(name) {
        const parts = String(name || '?').trim().split(/\s+/);
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      }

      function avatarColor(name) {
        const palette = [
          'bg-teal-100 text-teal-800',
          'bg-orange-100 text-orange-800',
          'bg-sky-100 text-sky-800',
          'bg-amber-100 text-amber-800',
          'bg-emerald-100 text-emerald-800',
          'bg-rose-100 text-rose-800',
          'bg-indigo-100 text-indigo-800'
        ];
        let hash = 0;
        for (let i = 0; i < String(name).length; i++) {
          hash = (hash * 31 + String(name).charCodeAt(i)) % palette.length;
        }
        return palette[hash];
      }

      function showToast(message) {
        const el = document.getElementById('toast');
        document.getElementById('toastText').textContent = message;
        el.classList.remove('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
        if (window.lucide) lucide.createIcons();
      }

      function copyToClipboard(text, label) {
        const done = () => showToast((label || 'Contact') + ' copied!');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
        } else {
          fallbackCopy(text, done);
        }
      }

      function fallbackCopy(text, cb) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        cb();
      }

      function updateConnectionBanner() {
        const banner = document.getElementById('connectionBanner');
        const dot = document.getElementById('connDot');
        const text = document.getElementById('connText');
        const btn = document.getElementById('btnOpenConnect');
        const footerMode = document.getElementById('footerModeText');
        const resetDemoBtn = document.getElementById('btnResetDemo');
        const refreshBtn = document.getElementById('btnRefresh');
        const authLabel = document.getElementById('authBtnLabel');

        if (isLiveMode) {
          banner.className = 'bg-emerald-50 border-b border-emerald-200/80 text-emerald-950 text-xs';
          dot.className = 'w-2 h-2 rounded-full bg-emerald-500 shrink-0';
          text.innerHTML = '<strong>Live · Supabase Connected:</strong> Requests, users, and help offers are synced in real time.';
          btn.textContent = 'Settings';
          btn.className = 'font-bold text-emerald-900 underline underline-offset-2 hover:text-brand-teal transition whitespace-nowrap';
          footerMode.textContent = '· Connected live to Supabase.';
          resetDemoBtn.classList.add('hidden');
          refreshBtn.classList.remove('hidden');
          authLabel.textContent = currentUser
            ? (currentProfile?.full_name || currentUser.email.split('@')[0])
            : 'Sign In';
        } else {
          banner.className = 'bg-amber-50 border-b border-amber-200/80 text-amber-950 text-xs';
          dot.className = 'w-2 h-2 rounded-full bg-amber-500 shrink-0';
          text.innerHTML = '<strong>Demo Mode:</strong> Data is saved locally in this browser. Connect your Supabase project to go live.';
          btn.textContent = 'Connect Supabase';
          btn.className = 'font-bold text-amber-900 underline underline-offset-2 hover:text-brand-terra transition whitespace-nowrap';
          footerMode.textContent = '· Demo data stored locally in your browser.';
          resetDemoBtn.classList.remove('hidden');
          refreshBtn.classList.add('hidden');
          authLabel.textContent = currentUser ? currentUser.full_name : 'Sign In (Demo)';
        }
      }

      // ============================================================
      // SUPABASE INITIALIZATION, AUTH, REALTIME & CRUD
      // ============================================================
      async function initSupabase(url, key) {
        if (!window.supabase || !window.supabase.createClient) {
          throw new Error('Supabase client library failed to load. Check your internet connection.');
        }
        const client = window.supabase.createClient(url.trim(), key.trim());
        // Quick connectivity check against public requests table
        const { error } = await client.from('requests').select('id').limit(1);
        if (error) {
          throw new Error(error.message || 'Could not query the "requests" table. Make sure you ran the SQL schema first.');
        }
        sb = client;
        isLiveMode = true;

        // Load existing auth session
        const { data: sessionData } = await sb.auth.getSession();
        currentUser = sessionData?.session?.user || null;
        if (currentUser) await loadUserProfile();

        sb.auth.onAuthStateChange(async (_event, session) => {
          currentUser = session?.user || null;
          if (currentUser) {
            await loadUserProfile();
          } else {
            currentProfile = null;
          }
          await fetchRequestsFromSupabase();
          updateConnectionBanner();
          render();
        });

        setupRealtime();
        await fetchRequestsFromSupabase();
        updateConnectionBanner();
        render();
      }

      async function loadUserProfile() {
        if (!sb || !currentUser) return;
        const { data } = await sb
          .from('profiles')
          .select('*')
          .eq('id', currentUser.id)
          .maybeSingle();
        if (data) {
          currentProfile = data;
        } else {
          currentProfile = {
            id: currentUser.id,
            full_name: currentUser.user_metadata?.full_name || currentUser.email.split('@')[0],
            neighborhood: currentUser.user_metadata?.neighborhood || '',
            phone: currentUser.user_metadata?.phone || ''
          };
        }
      }

      function setupRealtime() {
        if (!sb) return;
        if (realtimeChannel) {
          try { sb.removeChannel(realtimeChannel); } catch (e) {}
        }
        realtimeChannel = sb
          .channel('aji-nt3awno-live')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'requests' }, () => {
            fetchRequestsFromSupabase();
          })
          .on('postgres_changes', { event: '*', schema: 'public', table: 'offers' }, () => {
            fetchRequestsFromSupabase();
          })
          .subscribe();
      }

      function normalizeSupabaseRequest(row) {
        const myUid = currentUser?.id || null;
        const offers = (row.offers || [])
          .map((o) => ({
            id: o.id,
            name: o.profiles?.full_name || 'Neighbor',
            contact: o.contact || '',
            message: o.message || '',
            userId: o.user_id,
            isMine: Boolean(myUid && o.user_id === myUid),
            createdAt: o.created_at ? new Date(o.created_at).getTime() : Date.now()
          }))
          .sort((a, b) => b.createdAt - a.createdAt);

        return {
          id: row.id,
          userId: row.user_id,
          title: row.title,
          category: row.category,
          urgency: row.urgency,
          description: row.description,
          author: row.profiles?.full_name || 'Community Member',
          location: row.location,
          contactMethod: row.contact_method || 'inapp',
          contactValue: row.contact_value || '',
          status: row.status || 'open',
          isMine: Boolean(myUid && row.user_id === myUid),
          createdAt: row.created_at ? new Date(row.created_at).getTime() : Date.now(),
          offers
        };
      }

      async function fetchRequestsFromSupabase() {
        if (!sb || !isLiveMode) return;
        const loadingEl = document.getElementById('loadingState');
        loadingEl.classList.remove('hidden');
        try {
          const { data, error } = await sb
            .from('requests')
            .select(`
              id, user_id, title, category, urgency, description, location,
              contact_method, contact_value, status, created_at,
              profiles:user_id ( full_name ),
              offers ( id, user_id, message, contact, created_at, profiles:user_id ( full_name ) )
            `)
            .order('created_at', { ascending: false });

          if (error) {
            showToast('Could not load requests: ' + error.message);
            return;
          }
          state.requests = (data || []).map(normalizeSupabaseRequest);
          render();
          if (activeDetailId) {
            const updated = state.requests.find((r) => r.id === activeDetailId);
            if (updated) renderDetailContent(updated);
          }
        } finally {
          loadingEl.classList.add('hidden');
        }
      }

      function disconnectSupabase() {
        if (realtimeChannel && sb) {
          try { sb.removeChannel(realtimeChannel); } catch (e) {}
        }
        sb = null;
        isLiveMode = false;
        currentUser = null;
        currentProfile = null;
        clearConfig();
        state = loadDemoState();
        updateConnectionBanner();
        render();
        showToast('Switched back to Demo Mode.');
      }

      // Filtering & sorting
      function getFilteredRequests() {
        const q = searchQuery.trim().toLowerCase();
        const filtered = state.requests.filter((req) => {
          if (activeTab === 'mine' && !req.isMine) return false;
          if (activeTab === 'offers' && !req.offers.some((o) => o.isMine)) return false;
          if (activeCategory !== 'all' && req.category !== activeCategory) return false;
          if (activeStatus !== 'all' && req.status !== activeStatus) return false;
          if (q) {
            const hay = [req.title, req.description, req.location, req.author, getCategory(req.category).label].join(' ').toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        filtered.sort((a, b) => {
          if (activeSort === 'urgent') {
            const diff = (URGENCY_META[b.urgency]?.rank || 0) - (URGENCY_META[a.urgency]?.rank || 0);
            if (diff !== 0) return diff;
          } else if (activeSort === 'offers') {
            const diff = b.offers.length - a.offers.length;
            if (diff !== 0) return diff;
          }
          return b.createdAt - a.createdAt;
        });

        return filtered;
      }

      // Rendering
      function renderCategoryChips() {
        const container = document.getElementById('categoryChips');
        container.innerHTML = CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const cls = isActive
            ? 'bg-brand-teal text-white border-brand-teal shadow-sm'
            : 'bg-white text-brand-ink border-stone-200 hover:bg-brand-sand';
          return `
            <button type="button" data-cat="${cat.id}" class="cat-chip shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${cls}">
              <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i>
              <span>${escapeHtml(cat.label)}</span>
            </button>
          `;
        }).join('');

        container.querySelectorAll('.cat-chip').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeCategory = btn.getAttribute('data-cat');
            render();
          });
        });
      }

      function populateCategorySelect() {
        const select = document.getElementById('reqCategory');
        select.innerHTML = CATEGORIES.filter((c) => c.id !== 'all')
          .map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`)
          .join('');
      }

      function updateStatsAndBadges() {
        const total = state.requests.length;
        const mine = state.requests.filter((r) => r.isMine).length;
        const myOffers = state.requests.filter((r) => r.offers.some((o) => o.isMine)).length;
        const openCount = state.requests.filter((r) => r.status === 'open').length;
        const helpedCount = state.requests.filter((r) => r.status === 'helped').length;
        const totalOffers = state.requests.reduce((acc, r) => acc + r.offers.length, 0);

        document.getElementById('badgeAll').textContent = total;
        document.getElementById('badgeMine').textContent = mine;
        document.getElementById('badgeOffers').textContent = myOffers;
        document.getElementById('badgeAllMobile').textContent = total;
        document.getElementById('badgeMineMobile').textContent = mine;
        document.getElementById('badgeOffersMobile').textContent = myOffers;

        document.getElementById('statOpen').textContent = openCount;
        document.getElementById('statOffers').textContent = totalOffers;
        document.getElementById('statHelped').textContent = helpedCount;

        document.querySelectorAll('.nav-tab').forEach((btn) => {
          const isActive = btn.getAttribute('data-tab') === activeTab;
          if (isActive) {
            btn.classList.add('bg-white', 'text-brand-teal', 'shadow-sm');
            btn.classList.remove('text-brand-muted', 'hover:text-brand-ink');
          } else {
            btn.classList.remove('bg-white', 'text-brand-teal', 'shadow-sm');
            btn.classList.add('text-brand-muted', 'hover:text-brand-ink');
          }
        });

        document.getElementById('heroBanner').classList.toggle('hidden', activeTab !== 'all');

        const heading = document.getElementById('feedHeading');
        const subheading = document.getElementById('feedSubheading');
        if (activeTab === 'all') {
          heading.textContent = 'Public Help Board';
          subheading.textContent = 'Visible to everyone in the community. Pick any request to contact the requester and help out.';
        } else if (activeTab === 'mine') {
          heading.textContent = 'My Help Requests';
          subheading.textContent = 'Track offers from neighbors, mark requests as helped, or remove posts you no longer need.';
        } else {
          heading.textContent = 'Requests I Offered to Help';
          subheading.textContent = 'All public requests where you sent a contact message to the requester.';
        }
      }

      function renderCards() {
        const list = getFilteredRequests();
        const grid = document.getElementById('requestsGrid');
        const empty = document.getElementById('emptyState');
        const countEl = document.getElementById('resultsCount');

        countEl.textContent = list.length + (list.length === 1 ? ' request' : ' requests');

        if (list.length === 0) {
          grid.innerHTML = '';
          empty.classList.remove('hidden');
          const emptyTitle = document.getElementById('emptyTitle');
          const emptyDesc = document.getElementById('emptyDesc');
          if (activeTab === 'mine' && isLiveMode && !currentUser) {
            emptyTitle.textContent = 'Sign in to view your requests';
            emptyDesc.textContent = 'Log in or create an account to post help requests and manage them from anywhere.';
          } else if (activeTab === 'mine' && state.requests.every((r) => !r.isMine)) {
            emptyTitle.textContent = "You haven't posted a request yet";
            emptyDesc.textContent = 'Need a hand with something? Post it so everyone in the community can see it and contact you.';
          } else if (activeTab === 'offers' && state.requests.every((r) => !r.offers.some((o) => o.isMine))) {
            emptyTitle.textContent = "You haven't offered help yet";
            emptyDesc.textContent = 'Browse the Public Board and click "I Can Help" on any request to reach out.';
          } else {
            emptyTitle.textContent = 'No matching help requests';
            emptyDesc.textContent = 'Try clearing your filters or be the first to post a request for help.';
          }
          return;
        }

        empty.classList.add('hidden');
        grid.innerHTML = list.map((req) => {
          const cat = getCategory(req.category);
          const urg = URGENCY_META[req.urgency] || URGENCY_META.soon;
          const isHelped = req.status === 'helped';
          const offerCount = req.offers.length;
          const hasMyOffer = req.offers.some((o) => o.isMine);

          return `
            <article class="bg-white rounded-2xl border ${isHelped ? 'border-stone-200/70 opacity-85' : 'border-stone-200/90'} p-5 flex flex-col justify-between gap-4 card-hover">
              <div class="space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${cat.badge}">
                    <i data-lucide="${cat.icon}" class="w-3 h-3"></i>
                    ${escapeHtml(cat.label)}
                  </span>
                  <div class="flex items-center gap-1.5">
                    ${req.isMine ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900">Yours</span>' : ''}
                    ${isHelped
                      ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800"><i data-lucide="check" class="w-3 h-3"></i>Helped</span>'
                      : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${urg.badge}"><span class="w-1.5 h-1.5 rounded-full ${urg.dot}"></span>${urg.label}</span>`
                    }
                  </div>
                </div>

                <div>
                  <h3 class="font-bold text-[15px] text-brand-ink leading-snug line-clamp-2">${escapeHtml(req.title)}</h3>
                  <p class="mt-1.5 text-sm text-brand-muted leading-relaxed line-clamp-3">${escapeHtml(req.description)}</p>
                </div>

                <div class="flex items-center gap-2.5 pt-1">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarColor(req.author)}">
                    ${escapeHtml(initials(req.author))}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="text-xs font-semibold text-brand-ink truncate">${escapeHtml(req.author)}</div>
                    <div class="text-[11px] text-brand-muted flex items-center gap-1 truncate">
                      <i data-lucide="map-pin" class="w-3 h-3 shrink-0"></i>
                      <span class="truncate">${escapeHtml(req.location)}</span>
                      <span>·</span>
                      <span class="shrink-0">${timeAgo(req.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                <div class="text-xs font-medium text-brand-muted flex items-center gap-1">
                  <i data-lucide="users" class="w-3.5 h-3.5"></i>
                  <span>${offerCount} ${offerCount === 1 ? 'offer' : 'offers'}</span>
                  ${hasMyOffer ? '<span class="text-brand-teal font-semibold">· You offered</span>' : ''}
                </div>
                <button
                  type="button"
                  data-open-id="${escapeHtml(req.id)}"
                  class="btn-open-detail inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    isHelped || req.isMine
                      ? 'bg-brand-sand hover:bg-brand-sand-dark text-brand-ink border border-stone-200'
                      : 'bg-brand-teal hover:bg-brand-teal-dark text-white shadow-sm'
                  }"
                >
                  <i data-lucide="${isHelped || req.isMine ? 'eye' : 'message-circle'}" class="w-3.5 h-3.5"></i>
                  <span>${isHelped ? 'View Details' : req.isMine ? 'Manage' : 'I Can Help'}</span>
                </button>
              </div>
            </article>
          `;
        }).join('');

        grid.querySelectorAll('.btn-open-detail').forEach((btn) => {
          btn.addEventListener('click', () => {
            openDetailModal(btn.getAttribute('data-open-id'));
          });
        });
      }

      function render() {
        updateStatsAndBadges();
        renderCategoryChips();
        renderCards();
        if (window.lucide) lucide.createIcons();
      }

      // ============================================================
      // CONNECT MODAL
      // ============================================================
      function openConnectModal() {
        document.getElementById('connectError').classList.add('hidden');
        const saved = loadSavedConfig();
        document.getElementById('sbUrlInput').value = saved?.url || '';
        document.getElementById('sbKeyInput').value = saved?.key || '';
        document.getElementById('btnDisconnectSb').classList.toggle('hidden', !isLiveMode);
        document.getElementById('connectModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        if (window.lucide) lucide.createIcons();
      }

      function closeConnectModal() {
        document.getElementById('connectModal').classList.add('hidden');
        document.body.style.overflow = '';
      }

      async function handleConnectSubmit(e) {
        e.preventDefault();
        const url = document.getElementById('sbUrlInput').value.trim();
        const key = document.getElementById('sbKeyInput').value.trim();
        const errEl = document.getElementById('connectError');
        const btn = document.getElementById('btnSaveConnect');
        errEl.classList.add('hidden');

        btn.disabled = true;
        btn.querySelector('span').textContent = 'Connecting…';
        try {
          await initSupabase(url, key);
          saveConfig(url, key);
          closeConnectModal();
          showToast('Connected live to Supabase!');
        } catch (err) {
          errEl.textContent = err.message || 'Connection failed.';
          errEl.classList.remove('hidden');
        } finally {
          btn.disabled = false;
          btn.querySelector('span').textContent = 'Connect Live';
        }
      }

      // ============================================================
      // AUTH MODAL
      // ============================================================
      function setAuthMode(mode) {
        authMode = mode;
        const isSignup = mode === 'signup';
        document.getElementById('tabAuthLogin').className = !isSignup
          ? 'py-1.5 rounded-lg text-sm font-semibold transition bg-white text-brand-teal shadow-sm'
          : 'py-1.5 rounded-lg text-sm font-semibold transition text-brand-muted hover:text-brand-ink';
        document.getElementById('tabAuthSignup').className = isSignup
          ? 'py-1.5 rounded-lg text-sm font-semibold transition bg-white text-brand-teal shadow-sm'
          : 'py-1.5 rounded-lg text-sm font-semibold transition text-brand-muted hover:text-brand-ink';
        document.getElementById('authNameWrap').classList.toggle('hidden', !isSignup);
        document.getElementById('authExtraWrap').classList.toggle('hidden', !isSignup);
        document.getElementById('authFullName').required = isSignup;
        document.getElementById('btnAuthSubmit').textContent = isSignup ? 'Create Account' : 'Log In';
        document.getElementById('authModalTitle').textContent = isSignup ? 'Create Account' : 'Sign In';
        document.getElementById('authMessage').classList.add('hidden');
      }

      function showAuthMessage(msg, isError) {
        const el = document.getElementById('authMessage');
        el.textContent = msg;
        el.className = isError
          ? 'text-xs font-medium rounded-xl px-3.5 py-2.5 border text-red-700 bg-red-50 border-red-200'
          : 'text-xs font-medium rounded-xl px-3.5 py-2.5 border text-emerald-800 bg-emerald-50 border-emerald-200';
      }

      function openAuthModal(defaultMode) {
        if (!isLiveMode) {
          openConnectModal();
          showToast('Connect Supabase first to enable real user accounts.');
          return;
        }
        const signedIn = Boolean(currentUser);
        document.getElementById('authSignedOutView').classList.toggle('hidden', signedIn);
        document.getElementById('authSignedInView').classList.toggle('hidden', !signedIn);
        if (signedIn) {
          document.getElementById('authModalTitle').textContent = 'Your Account';
          document.getElementById('authModalSub').textContent = 'Signed in to aji nt3awno.';
          const displayName = currentProfile?.full_name || currentUser.email.split('@')[0];
          document.getElementById('accountAvatar').textContent = initials(displayName);
          document.getElementById('accountName').textContent = displayName;
          document.getElementById('accountEmail').textContent = currentUser.email;
          const metaParts = [currentProfile?.neighborhood, currentProfile?.phone].filter(Boolean);
          document.getElementById('accountMeta').textContent = metaParts.join(' · ') || 'Community member';
        } else {
          document.getElementById('authModalSub').textContent = 'Access your account to post requests and contact helpers.';
          setAuthMode(defaultMode || 'login');
        }
        document.getElementById('authModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        if (window.lucide) lucide.createIcons();
      }

      function closeAuthModal() {
        document.getElementById('authModal').classList.add('hidden');
        document.body.style.overflow = '';
      }

      async function handleAuthSubmit(e) {
        e.preventDefault();
        if (!sb) return;
        const email = document.getElementById('authEmail').value.trim();
        const password = document.getElementById('authPassword').value;
        const fullName = document.getElementById('authFullName').value.trim();
        const neighborhood = document.getElementById('authNeighborhood').value.trim();
        const phone = document.getElementById('authPhone').value.trim();
        const btn = document.getElementById('btnAuthSubmit');

        btn.disabled = true;
        document.getElementById('authMessage').classList.add('hidden');

        try {
          if (authMode === 'signup') {
            const { data, error } = await sb.auth.signUp({
              email,
              password,
              options: { data: { full_name: fullName, neighborhood, phone } }
            });
            if (error) throw error;
            if (data.user && data.session) {
              await sb.from('profiles').upsert({
                id: data.user.id,
                full_name: fullName,
                neighborhood: neighborhood || null,
                phone: phone || null
              });
              currentUser = data.user;
              await loadUserProfile();
              closeAuthModal();
              updateConnectionBanner();
              await fetchRequestsFromSupabase();
              showToast('Welcome to aji nt3awno, ' + fullName + '!');
            } else {
              showAuthMessage('Account created! Please check your email to confirm your address, then log in.', false);
            }
          } else {
            const { data, error } = await sb.auth.signInWithPassword({ email, password });
            if (error) throw error;
            currentUser = data.user;
            // Ensure profile row exists
            await loadUserProfile();
            if (currentUser && currentProfile) {
              await sb.from('profiles').upsert({
                id: currentUser.id,
                full_name: currentProfile.full_name,
                neighborhood: currentProfile.neighborhood || null,
                phone: currentProfile.phone || null
              });
            }
            closeAuthModal();
            updateConnectionBanner();
            await fetchRequestsFromSupabase();
            showToast('Welcome back!');
          }
          document.getElementById('authForm').reset();
        } catch (err) {
          showAuthMessage(err.message || 'Authentication failed.', true);
        } finally {
          btn.disabled = false;
        }
      }

      async function handleSignOut() {
        if (sb) {
          await sb.auth.signOut();
        }
        currentUser = null;
        currentProfile = null;
        closeAuthModal();
        updateConnectionBanner();
        if (isLiveMode) await fetchRequestsFromSupabase();
        else render();
        showToast('Signed out.');
      }

      // ============================================================
      // POST MODAL
      // ============================================================
      function syncContactFieldVisibility() {
        const method = document.getElementById('reqContactMethod').value;
        const wrap = document.getElementById('contactValueWrap');
        const label = document.getElementById('reqContactLabel');
        const input = document.getElementById('reqContactValue');
        if (method === 'inapp') {
          wrap.classList.add('hidden');
          input.required = false;
        } else {
          wrap.classList.remove('hidden');
          input.required = true;
          if (method === 'whatsapp') {
            label.textContent = 'Phone / WhatsApp Number *';
            input.placeholder = '+212 6XX XX XX XX';
            input.type = 'text';
          } else {
            label.textContent = 'Email Address *';
            input.placeholder = 'you@example.com';
            input.type = 'email';
          }
        }
      }

      function openPostModal() {
        if (isLiveMode && !currentUser) {
          openAuthModal('login');
          showToast('Please sign in first to post a help request.');
          return;
        }
        document.getElementById('postFormError').classList.add('hidden');
        const nameInput = document.getElementById('reqName');
        const locInput = document.getElementById('reqLocation');
        const contactInput = document.getElementById('reqContactValue');

        if (isLiveMode && currentProfile) {
          nameInput.value = currentProfile.full_name || '';
          nameInput.readOnly = true;
          if (!locInput.value && currentProfile.neighborhood) locInput.value = currentProfile.neighborhood;
          if (!contactInput.value && currentProfile.phone) contactInput.value = currentProfile.phone;
        } else {
          nameInput.readOnly = false;
          if (state.lastUserName && !nameInput.value) nameInput.value = state.lastUserName;
        }

        syncContactFieldVisibility();
        document.getElementById('postModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        setTimeout(() => document.getElementById('reqTitle').focus(), 50);
      }

      function closePostModal() {
        document.getElementById('postModal').classList.add('hidden');
        document.body.style.overflow = '';
      }

      async function handlePostSubmit(e) {
        e.preventDefault();
        const title = document.getElementById('reqTitle').value.trim();
        const category = document.getElementById('reqCategory').value;
        const urgency = document.getElementById('reqUrgency').value;
        const description = document.getElementById('reqDesc').value.trim();
        const author = document.getElementById('reqName').value.trim();
        const location = document.getElementById('reqLocation').value.trim();
        const contactMethod = document.getElementById('reqContactMethod').value;
        const contactValue = contactMethod === 'inapp' ? '' : document.getElementById('reqContactValue').value.trim();

        const errEl = document.getElementById('postFormError');
        if (!title || !description || !author || !location || (contactMethod !== 'inapp' && !contactValue)) {
          errEl.textContent = 'Please fill in all required fields before publishing.';
          errEl.classList.remove('hidden');
          return;
        }

        const btn = document.getElementById('btnSubmitPost');
        btn.disabled = true;

        try {
          if (isLiveMode && sb && currentUser) {
            const { error } = await sb.from('requests').insert({
              user_id: currentUser.id,
              title,
              category,
              urgency,
              description,
              location,
              contact_method: contactMethod,
              contact_value: contactValue || null,
              status: 'open'
            });
            if (error) throw error;
            await fetchRequestsFromSupabase();
          } else {
            state.requests.unshift({
              id: 'req-' + Date.now(),
              title,
              category,
              urgency,
              description,
              author,
              location,
              contactMethod,
              contactValue,
              status: 'open',
              isMine: true,
              createdAt: Date.now(),
              offers: []
            });
            state.lastUserName = author;
            saveState();
          }

          document.getElementById('postForm').reset();
          closePostModal();

          activeTab = 'all';
          activeCategory = 'all';
          activeStatus = 'all';
          searchQuery = '';
          document.getElementById('searchInput').value = '';
          document.getElementById('btnClearSearch').classList.add('hidden');
          document.getElementById('statusFilter').value = 'all';

          render();
          showToast('Your help request is now live on the public board!');
        } catch (err) {
          errEl.textContent = err.message || 'Could not publish request.';
          errEl.classList.remove('hidden');
        } finally {
          btn.disabled = false;
        }
      }

      // ============================================================
      // DETAIL / CONTACT MODAL
      // ============================================================
      function openDetailModal(id) {
        const req = state.requests.find((r) => r.id === id);
        if (!req) return;
        activeDetailId = id;
        renderDetailContent(req);

        const offerNameInput = document.getElementById('offerName');
        const offerContactInput = document.getElementById('offerContact');
        if (isLiveMode && currentProfile) {
          offerNameInput.value = currentProfile.full_name || '';
          offerNameInput.readOnly = true;
          if (!offerContactInput.value && (currentProfile.phone || currentUser?.email)) {
            offerContactInput.value = currentProfile.phone || currentUser.email;
          }
        } else {
          offerNameInput.readOnly = false;
          if (state.lastUserName && !offerNameInput.value) offerNameInput.value = state.lastUserName;
        }

        document.getElementById('detailModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        if (window.lucide) lucide.createIcons();
      }

      function closeDetailModal() {
        activeDetailId = null;
        document.getElementById('detailModal').classList.add('hidden');
        document.body.style.overflow = '';
      }

      function renderDetailContent(req) {
        const cat = getCategory(req.category);
        const urg = URGENCY_META[req.urgency] || URGENCY_META.soon;
        const isHelped = req.status === 'helped';

        document.getElementById('detailBadges').innerHTML = `
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${cat.badge}">
            <i data-lucide="${cat.icon}" class="w-3 h-3"></i>
            ${escapeHtml(cat.label)}
          </span>
          ${isHelped
            ? '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800"><i data-lucide="check" class="w-3 h-3"></i>Helped</span>'
            : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${urg.badge}"><span class="w-1.5 h-1.5 rounded-full ${urg.dot}"></span>${urg.label}</span>`
          }
        `;

        document.getElementById('detailTitle').textContent = req.title;
        document.getElementById('detailMeta').innerHTML = `
          <span class="inline-flex items-center gap-1 font-medium text-brand-ink"><i data-lucide="user" class="w-3.5 h-3.5 text-brand-muted"></i>${escapeHtml(req.author)}</span>
          <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i>${escapeHtml(req.location)}</span>
          <span class="inline-flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5"></i>Posted ${timeAgo(req.createdAt)}</span>
        `;
        document.getElementById('detailDesc').textContent = req.description;
        document.getElementById('detailAuthorName').textContent = req.author;

        const contactBadge = document.getElementById('detailContactTypeBadge');
        const contactBox = document.getElementById('detailContactDirect');
        if (req.contactMethod === 'whatsapp' && req.contactValue) {
          const waDigits = req.contactValue.replace(/[^\d]/g, '');
          contactBadge.textContent = 'WhatsApp / Phone';
          contactBox.innerHTML = `
            <span class="text-sm font-bold text-brand-ink bg-white border border-stone-200 px-3 py-1.5 rounded-xl">${escapeHtml(req.contactValue)}</span>
            <button type="button" id="btnCopyContact" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-white hover:bg-stone-50 text-brand-ink border border-stone-200 transition">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>Copy
            </button>
            <a href="https://wa.me/${encodeURIComponent(waDigits)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition">
              <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>Open WhatsApp
            </a>
          `;
          document.getElementById('btnCopyContact').addEventListener('click', () => copyToClipboard(req.contactValue, 'Phone number'));
        } else if (req.contactMethod === 'email' && req.contactValue) {
          contactBadge.textContent = 'Email';
          contactBox.innerHTML = `
            <span class="text-sm font-bold text-brand-ink bg-white border border-stone-200 px-3 py-1.5 rounded-xl break-all">${escapeHtml(req.contactValue)}</span>
            <button type="button" id="btnCopyContact" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-white hover:bg-stone-50 text-brand-ink border border-stone-200 transition">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>Copy
            </button>
            <a href="mailto:${encodeURIComponent(req.contactValue)}?subject=${encodeURIComponent('aji nt3awno: ' + req.title)}" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white transition">
              <i data-lucide="mail" class="w-3.5 h-3.5"></i>Send Email
            </a>
          `;
          document.getElementById('btnCopyContact').addEventListener('click', () => copyToClipboard(req.contactValue, 'Email address'));
        } else {
          contactBadge.textContent = 'In-app message';
          contactBox.innerHTML = `<p class="text-xs text-brand-teal-dark font-medium">Use the "Offer to Help" form below to reach ${escapeHtml(req.author)} directly.</p>`;
        }

        const ownerBar = document.getElementById('ownerActionsBar');
        if (req.isMine) {
          ownerBar.classList.remove('hidden');
          ownerBar.classList.add('flex');
          document.getElementById('btnToggleStatus').textContent = isHelped ? 'Reopen Request' : 'Mark as Helped';
        } else {
          ownerBar.classList.add('hidden');
          ownerBar.classList.remove('flex');
        }

        document.getElementById('offerFormSection').classList.toggle('hidden', isHelped);
        const needLoginForOffer = isLiveMode && !currentUser;
        document.getElementById('offerLoginPrompt').classList.toggle('hidden', !needLoginForOffer);
        document.getElementById('offerForm').classList.toggle('hidden', needLoginForOffer);

        document.getElementById('detailOffersCount').textContent = req.offers.length + (req.offers.length === 1 ? ' response' : ' responses');
        const offersList = document.getElementById('detailOffersList');
        if (req.offers.length === 0) {
          offersList.innerHTML = `<div class="text-xs text-brand-muted bg-brand-sand rounded-xl px-4 py-4 text-center border border-dashed border-stone-200">No offers yet. Be the first to reach out!</div>`;
        } else {
          offersList.innerHTML = req.offers.map((off) => `
            <div class="rounded-xl bg-brand-sand/80 border border-stone-200/80 p-3.5 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${avatarColor(off.name)}">${escapeHtml(initials(off.name))}</div>
                  <span class="text-xs font-bold text-brand-ink">${escapeHtml(off.name)}</span>
                  ${off.isMine ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-brand-teal-light text-brand-teal-dark">You</span>' : ''}
                </div>
                <span class="text-[11px] text-brand-muted">${timeAgo(off.createdAt)}</span>
              </div>
              <p class="text-xs sm:text-sm text-brand-ink leading-relaxed">${escapeHtml(off.message)}</p>
              <div class="text-[11px] font-medium text-brand-teal-dark flex items-center gap-1 pt-0.5">
                <i data-lucide="phone-call" class="w-3 h-3"></i>
                <span>Contact: ${escapeHtml(off.contact)}</span>
              </div>
            </div>
          `).join('');
        }
        if (window.lucide) lucide.createIcons();
      }

      async function handleOfferSubmit(e) {
        e.preventDefault();
        if (!activeDetailId) return;
        const req = state.requests.find((r) => r.id === activeDetailId);
        if (!req) return;

        const name = document.getElementById('offerName').value.trim();
        const contact = document.getElementById('offerContact').value.trim();
        const message = document.getElementById('offerMessage').value.trim();
        if (!name || !contact || !message) return;

        const btn = document.getElementById('btnSubmitOffer');
        btn.disabled = true;
        try {
          if (isLiveMode && sb && currentUser) {
            const { error } = await sb.from('offers').insert({
              request_id: req.id,
              user_id: currentUser.id,
              message,
              contact
            });
            if (error) throw error;
            document.getElementById('offerMessage').value = '';
            await fetchRequestsFromSupabase();
          } else {
            req.offers.unshift({
              id: 'off-' + Date.now(),
              name,
              contact,
              message,
              isMine: true,
              createdAt: Date.now()
            });
            state.lastUserName = name;
            saveState();
            document.getElementById('offerMessage').value = '';
            document.getElementById('offerContact').value = '';
            renderDetailContent(req);
            render();
          }
          showToast('Your offer was sent to ' + req.author + '!');
        } catch (err) {
          showToast('Could not send offer: ' + (err.message || 'Unknown error'));
        } finally {
          btn.disabled = false;
        }
      }

      // Wire events
      populateCategorySelect();

      document.getElementById('btnLogoHome').addEventListener('click', () => {
        activeTab = 'all';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      document.querySelectorAll('.nav-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.getAttribute('data-tab');
          render();
        });
      });

      // Connect modal events
      document.getElementById('btnOpenConnect').addEventListener('click', openConnectModal);
      document.getElementById('btnFooterConnect').addEventListener('click', openConnectModal);
      document.getElementById('btnCloseConnect').addEventListener('click', closeConnectModal);
      document.getElementById('btnCancelConnect').addEventListener('click', closeConnectModal);
      document.getElementById('connectForm').addEventListener('submit', handleConnectSubmit);
      document.getElementById('btnDisconnectSb').addEventListener('click', () => {
        disconnectSupabase();
        closeConnectModal();
      });

      // Auth modal events
      document.getElementById('btnOpenAuth').addEventListener('click', () => openAuthModal('login'));
      document.getElementById('btnOfferSignIn').addEventListener('click', () => {
        closeDetailModal();
        openAuthModal('login');
      });
      document.getElementById('btnCloseAuth').addEventListener('click', closeAuthModal);
      document.getElementById('tabAuthLogin').addEventListener('click', () => setAuthMode('login'));
      document.getElementById('tabAuthSignup').addEventListener('click', () => setAuthMode('signup'));
      document.getElementById('authForm').addEventListener('submit', handleAuthSubmit);
      document.getElementById('btnSignOut').addEventListener('click', handleSignOut);

      // Post modal events
      document.getElementById('btnOpenPost').addEventListener('click', openPostModal);
      document.getElementById('btnHeroPost').addEventListener('click', openPostModal);
      document.getElementById('btnEmptyPost').addEventListener('click', openPostModal);
      document.getElementById('btnClosePost').addEventListener('click', closePostModal);
      document.getElementById('btnCancelPost').addEventListener('click', closePostModal);
      document.getElementById('reqContactMethod').addEventListener('change', syncContactFieldVisibility);
      document.getElementById('postForm').addEventListener('submit', handlePostSubmit);

      document.getElementById('btnHeroBrowse').addEventListener('click', () => {
        document.getElementById('boardSection').scrollIntoView({ behavior: 'smooth' });
      });

      document.getElementById('btnRefresh').addEventListener('click', async () => {
        if (isLiveMode) {
          await fetchRequestsFromSupabase();
          showToast('Board refreshed!');
        }
      });

      const searchInput = document.getElementById('searchInput');
      const clearBtn = document.getElementById('btnClearSearch');
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        clearBtn.classList.toggle('hidden', !searchQuery);
        render();
      });
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearBtn.classList.add('hidden');
        render();
      });

      document.getElementById('statusFilter').addEventListener('change', (e) => {
        activeStatus = e.target.value;
        render();
      });

      document.getElementById('sortSelect').addEventListener('change', (e) => {
        activeSort = e.target.value;
        render();
      });

      document.getElementById('btnResetFilters').addEventListener('click', () => {
        activeCategory = 'all';
        activeStatus = 'all';
        searchQuery = '';
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        document.getElementById('statusFilter').value = 'all';
        render();
      });

      document.getElementById('btnCloseDetail').addEventListener('click', closeDetailModal);
      document.getElementById('offerForm').addEventListener('submit', handleOfferSubmit);

      document.getElementById('btnToggleStatus').addEventListener('click', async () => {
        if (!activeDetailId) return;
        const req = state.requests.find((r) => r.id === activeDetailId);
        if (!req) return;
        const nextStatus = req.status === 'helped' ? 'open' : 'helped';
        try {
          if (isLiveMode && sb && currentUser) {
            const { error } = await sb
              .from('requests')
              .update({ status: nextStatus })
              .eq('id', req.id);
            if (error) throw error;
            await fetchRequestsFromSupabase();
          } else {
            req.status = nextStatus;
            saveState();
            renderDetailContent(req);
            render();
          }
          showToast(nextStatus === 'helped' ? 'Marked as helped!' : 'Request reopened.');
        } catch (err) {
          showToast('Could not update status: ' + err.message);
        }
      });

      document.getElementById('btnDeleteRequest').addEventListener('click', () => {
        if (!activeDetailId) return;
        pendingDeleteId = activeDetailId;
        document.getElementById('confirmModal').classList.remove('hidden');
      });

      document.getElementById('btnCancelDelete').addEventListener('click', () => {
        pendingDeleteId = null;
        document.getElementById('confirmModal').classList.add('hidden');
      });

      document.getElementById('btnConfirmDelete').addEventListener('click', async () => {
        if (!pendingDeleteId) return;
        const targetId = pendingDeleteId;
        pendingDeleteId = null;
        document.getElementById('confirmModal').classList.add('hidden');
        try {
          if (isLiveMode && sb && currentUser) {
            const { error } = await sb.from('requests').delete().eq('id', targetId);
            if (error) throw error;
            closeDetailModal();
            await fetchRequestsFromSupabase();
          } else {
            state.requests = state.requests.filter((r) => r.id !== targetId);
            saveState();
            closeDetailModal();
            render();
          }
          showToast('Request deleted.');
        } catch (err) {
          showToast('Could not delete request: ' + err.message);
        }
      });

      document.getElementById('btnResetDemo').addEventListener('click', () => {
        state = {
          requests: JSON.parse(JSON.stringify(DEFAULT_REQUESTS)),
          lastUserName: ''
        };
        saveState();
        activeTab = 'all';
        activeCategory = 'all';
        activeStatus = 'all';
        searchQuery = '';
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        document.getElementById('statusFilter').value = 'all';
        render();
        showToast('Sample community requests restored.');
      });

      function saveState() {
        if (!isLiveMode) saveDemoState();
      }

      // Close modals on backdrop click or Escape
      ['connectModal', 'authModal', 'postModal', 'detailModal', 'confirmModal'].forEach((modalId) => {
        document.getElementById(modalId).addEventListener('click', (e) => {
          if (e.target.id === modalId) {
            if (modalId === 'connectModal') closeConnectModal();
            if (modalId === 'authModal') closeAuthModal();
            if (modalId === 'postModal') closePostModal();
            if (modalId === 'detailModal') closeDetailModal();
            if (modalId === 'confirmModal') {
              pendingDeleteId = null;
              document.getElementById('confirmModal').classList.add('hidden');
            }
          }
        });
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (!document.getElementById('confirmModal').classList.contains('hidden')) {
            pendingDeleteId = null;
            document.getElementById('confirmModal').classList.add('hidden');
          } else if (!document.getElementById('detailModal').classList.contains('hidden')) {
            closeDetailModal();
          } else if (!document.getElementById('postModal').classList.contains('hidden')) {
            closePostModal();
          } else if (!document.getElementById('authModal').classList.contains('hidden')) {
            closeAuthModal();
          } else if (!document.getElementById('connectModal').classList.contains('hidden')) {
            closeConnectModal();
          }
        }
      });

      // Boot: auto-connect if keys are configured, otherwise run Demo Mode
      (async function boot() {
        updateConnectionBanner();
        render();
        const savedCfg = loadSavedConfig();
        if (savedCfg) {
          try {
            await initSupabase(savedCfg.url, savedCfg.key);
          } catch (err) {
            showToast('Saved Supabase connection failed — running Demo Mode.');
            updateConnectionBanner();
          }
        }
      })();
    })();
