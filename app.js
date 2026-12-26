(function () {
      // Loaded from config.js in the multi-file project, or edited here in the single HTML file
      const DEFAULT_SUPABASE_URL = (window.AJI_CONFIG && window.AJI_CONFIG.SUPABASE_URL) || 'YOUR_SUPABASE_URL';
      const DEFAULT_SUPABASE_ANON_KEY = (window.AJI_CONFIG && window.AJI_CONFIG.SUPABASE_ANON_KEY) || 'YOUR_SUPABASE_ANON_KEY';

      const CONFIG_STORAGE_KEY = 'aji_nt3awno_supabase_cfg_v2';
      const DEMO_STORAGE_KEY = 'aji_nt3awno_career_state_v2';
      const DEMO_USERS_KEY = 'aji_nt3awno_demo_users_v2';
      const DEMO_SESSION_KEY = 'aji_nt3awno_demo_session_v2';

      // Strictly professional support categories for finding internships & jobs
      const CATEGORIES = [
        { id: 'all', label: 'All Support', icon: 'layout-grid', badge: 'bg-slate-100 text-slate-700' },
        { id: 'referral', label: 'Referral / Intro', icon: 'user-plus', badge: 'bg-blue-100 text-blue-800' },
        { id: 'internship_lead', label: 'Internship Lead', icon: 'graduation-cap', badge: 'bg-sky-100 text-sky-800' },
        { id: 'job_lead', label: 'Job Lead', icon: 'briefcase', badge: 'bg-indigo-100 text-indigo-800' },
        { id: 'cv_review', label: 'CV & Portfolio Review', icon: 'file-text', badge: 'bg-cyan-100 text-cyan-800' },
        { id: 'interview_prep', label: 'Interview Prep', icon: 'messages-square', badge: 'bg-blue-50 text-blue-700 border border-blue-200' },
        { id: 'mentorship', label: 'Career Advice', icon: 'compass', badge: 'bg-slate-100 text-blue-900' }
      ];

      const TYPE_META = {
        internship: { label: 'Internship', badge: 'bg-sky-50 text-sky-700 border border-sky-200', icon: 'graduation-cap' },
        job: { label: 'Job Search', badge: 'bg-blue-600 text-white', icon: 'briefcase' }
      };

      const URGENCY_META = {
        urgent: { label: 'Urgent', dot: 'bg-blue-700', badge: 'bg-blue-50 text-blue-800 border-blue-200', rank: 3 },
        soon: { label: 'This month', dot: 'bg-sky-500', badge: 'bg-sky-50 text-sky-800 border-sky-200', rank: 2 },
        flexible: { label: 'Flexible', dot: 'bg-slate-400', badge: 'bg-slate-50 text-slate-700 border-slate-200', rank: 1 }
      };

      function hoursAgo(h) {
        return Date.now() - h * 60 * 60 * 1000;
      }

      const DEFAULT_REQUESTS = [
        {
          id: 'req-201',
          requestType: 'internship',
          title: 'Seeking a 6-month PFE internship in Full-Stack Dev (React / Node)',
          category: 'referral',
          urgency: 'urgent',
          description: 'Final-year software engineering student in Casablanca. I have built two MERN web apps and a REST API for university projects. Looking for a referral or intro to engineering teams hiring PFE interns starting February.',
          author: 'Hamza El Amrani',
          location: 'Casablanca / Hybrid',
          contactMethod: 'linkedin',
          contactValue: 'https://linkedin.com/in/hamza-dev-demo',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(2),
          offers: [
            {
              id: 'off-201',
              name: 'Tariq Mansouri',
              contact: 'tariq.m.demo@example.com',
              message: 'Salam Hamza! My team in Casanearshore is opening 2 PFE React spots next week. Send me your CV and GitHub link.',
              isMine: false,
              createdAt: hoursAgo(1)
            }
          ]
        },
        {
          id: 'req-202',
          requestType: 'job',
          title: 'Could someone review my CV for Junior Financial Analyst roles?',
          category: 'cv_review',
          urgency: 'soon',
          description: 'Recent ENCG graduate applying to banks and Big 4 firms in Casablanca and Rabat. Getting very few callbacks so far — would deeply appreciate a 15-minute review of my CV and cover letter.',
          author: 'Salma Benali',
          location: 'Casablanca',
          contactMethod: 'email',
          contactValue: 'salma.finance.demo@example.com',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(5),
          offers: []
        },
        {
          id: 'req-203',
          requestType: 'job',
          title: 'Looking for Junior UI/UX Designer job leads (remote or Casa)',
          category: 'job_lead',
          urgency: 'urgent',
          description: '2 years of freelance experience designing SaaS dashboards and mobile apps in Figma. Ready to join a product team full-time. Happy to share my portfolio with anyone who knows of an opening.',
          author: 'Amina Idrissi',
          location: 'Casablanca / Remote',
          contactMethod: 'whatsapp',
          contactValue: '+212 661 24 88 19',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(9),
          offers: [
            {
              id: 'off-202',
              name: 'Karim Lahlou',
              contact: 'https://linkedin.com/in/karim-product-demo',
              message: 'A fintech startup in Maarif just posted for a Junior Product Designer. Let me connect you with their lead on LinkedIn.',
              isMine: false,
              createdAt: hoursAgo(4)
            }
          ]
        },
        {
          id: 'req-204',
          requestType: 'internship',
          title: 'Mock interview practice in French for a Data Science stage',
          category: 'interview_prep',
          urgency: 'soon',
          description: 'I have a technical + HR interview next Tuesday for a Data Science internship. Looking for someone experienced in analytics or HR to do a 30-minute practice call and give honest feedback.',
          author: 'Mehdi Radi',
          location: 'Rabat / Online',
          contactMethod: 'inapp',
          contactValue: '',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(18),
          offers: []
        },
        {
          id: 'req-205',
          requestType: 'internship',
          title: 'Need an internship lead in Digital Marketing (4–6 months)',
          category: 'internship_lead',
          urgency: 'flexible',
          description: 'Master 1 marketing student comfortable with Meta Ads, Canva, and SEO basics. Available from March in Casablanca or remote. Any recommendation of welcoming agencies or startups is hugely appreciated!',
          author: 'Zineb Tazi',
          location: 'Casablanca',
          contactMethod: 'linkedin',
          contactValue: 'https://linkedin.com/in/zineb-mkt-demo',
          status: 'open',
          isMine: false,
          createdAt: hoursAgo(29),
          offers: []
        },
        {
          id: 'req-206',
          requestType: 'job',
          title: 'Career advice transitioning from Support to Cloud / DevOps',
          category: 'mentorship',
          urgency: 'flexible',
          description: 'Working in IT support for 18 months and studying Linux + Docker after work. Thank you to Omar who mapped out a study roadmap and shared a junior cloud opening with me!',
          author: 'Yassine Chraibi',
          location: 'Casablanca',
          contactMethod: 'email',
          contactValue: 'yassine.cloud.demo@example.com',
          status: 'helped',
          isMine: false,
          createdAt: hoursAgo(48),
          offers: [
            {
              id: 'off-203',
              name: 'Omar Saidi',
              contact: 'omar.devops.demo@example.com',
              message: 'Happy to jump on a 20-minute call and share how I made the same jump two years ago.',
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
      let authMode = 'login';

      // App UI state
      let activeTab = 'all';
      let activeType = 'all';
      let activeCategory = 'all';
      let activeStatus = 'all';
      let activeSort = 'newest';
      let searchQuery = '';
      let activeDetailId = null;
      let pendingDeleteId = null;
      let toastTimer = null;

      function readJson(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
          return fallback;
        }
      }

      function writeJson(key, val) {
        try {
          localStorage.setItem(key, JSON.stringify(val));
        } catch (e) {}
      }

      function loadDemoState() {
        const parsed = readJson(DEMO_STORAGE_KEY, null);
        if (parsed && Array.isArray(parsed.requests)) return parsed;
        return { requests: JSON.parse(JSON.stringify(DEFAULT_REQUESTS)) };
      }

      function saveDemoState() {
        writeJson(DEMO_STORAGE_KEY, state);
      }

      function loadDemoUsers() {
        return readJson(DEMO_USERS_KEY, []);
      }

      function saveDemoUsers(users) {
        writeJson(DEMO_USERS_KEY, users);
      }

      function loadDemoSession() {
        return readJson(DEMO_SESSION_KEY, null);
      }

      function saveDemoSession(user) {
        if (user) writeJson(DEMO_SESSION_KEY, user);
        else {
          try { localStorage.removeItem(DEMO_SESSION_KEY); } catch (e) {}
        }
      }

      function loadSavedConfig() {
        if (
          DEFAULT_SUPABASE_URL &&
          !DEFAULT_SUPABASE_URL.includes('YOUR_SUPABASE_URL') &&
          DEFAULT_SUPABASE_ANON_KEY &&
          !DEFAULT_SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY')
        ) {
          return { url: DEFAULT_SUPABASE_URL, key: DEFAULT_SUPABASE_ANON_KEY };
        }
        const cfg = readJson(CONFIG_STORAGE_KEY, null);
        return cfg && cfg.url && cfg.key ? cfg : null;
      }

      function saveConfig(url, key) {
        writeJson(CONFIG_STORAGE_KEY, { url, key });
      }

      function clearConfig() {
        try { localStorage.removeItem(CONFIG_STORAGE_KEY); } catch (e) {}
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
        return CATEGORIES.find((c) => c.id === id) || CATEGORIES[1];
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
          'bg-blue-100 text-blue-800',
          'bg-sky-100 text-sky-800',
          'bg-indigo-100 text-indigo-800',
          'bg-cyan-100 text-cyan-800',
          'bg-blue-700 text-white',
          'bg-slate-200 text-slate-800'
        ];
        let hash = 0;
        for (let i = 0; i < String(name).length; i++) {
          hash = (hash * 31 + String(name).charCodeAt(i)) % palette.length;
        }
        return palette[hash];
      }

      function safeUrl(raw) {
        const trimmed = String(raw || '').trim();
        if (!trimmed) return '#';
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        return 'https://' + trimmed;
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
          banner.className = 'bg-blue-600 text-white text-xs';
          dot.className = 'w-2 h-2 rounded-full bg-white shrink-0';
          text.innerHTML = '<strong>Live · Supabase Connected:</strong> Accounts, job/internship requests, and offers sync in real time.';
          btn.textContent = 'Settings';
          btn.className = 'font-bold text-white underline underline-offset-2 hover:text-blue-100 transition whitespace-nowrap';
          footerMode.textContent = '· Connected live to Supabase.';
          resetDemoBtn.classList.add('hidden');
          refreshBtn.classList.remove('hidden');
        } else {
          banner.className = 'bg-brand-blue-soft border-b border-blue-200/80 text-brand-blue-navy text-xs';
          dot.className = 'w-2 h-2 rounded-full bg-brand-blue shrink-0';
          text.innerHTML = '<strong>Local Demo Mode:</strong> Accounts and posts are saved in this browser. Connect Supabase to go live.';
          btn.textContent = 'Connect Supabase';
          btn.className = 'font-bold text-brand-blue underline underline-offset-2 hover:text-brand-blue-navy transition whitespace-nowrap';
          footerMode.textContent = '· Professional support for internships & jobs.';
          resetDemoBtn.classList.remove('hidden');
          refreshBtn.classList.add('hidden');
        }

        if (currentUser) {
          authLabel.textContent = currentProfile?.full_name || currentUser.email.split('@')[0];
        } else {
          authLabel.textContent = 'Sign In';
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
        const { error } = await client.from('requests').select('id').limit(1);
        if (error) {
          throw new Error(error.message || 'Could not query the "requests" table. Make sure you ran schema.sql first.');
        }
        sb = client;
        isLiveMode = true;

        const { data: sessionData } = await sb.auth.getSession();
        currentUser = sessionData?.session?.user || null;
        if (currentUser) await loadUserProfile();

        sb.auth.onAuthStateChange(async (_event, session) => {
          currentUser = session?.user || null;
          if (currentUser) await loadUserProfile();
          else currentProfile = null;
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
        const { data } = await sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle();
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
          .channel('aji-nt3awno-career-live')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'requests' }, fetchRequestsFromSupabase)
          .on('postgres_changes', { event: '*', schema: 'public', table: 'offers' }, fetchRequestsFromSupabase)
          .subscribe();
      }

      function normalizeSupabaseRequest(row) {
        const myUid = currentUser?.id || null;
        const offers = (row.offers || [])
          .map((o) => ({
            id: o.id,
            name: o.profiles?.full_name || 'Community Member',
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
          requestType: row.request_type || 'job',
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
              id, user_id, request_type, title, category, urgency, description, location,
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
        clearConfig();
        state = loadDemoState();
        restoreDemoSession();
        updateConnectionBanner();
        render();
        showToast('Switched back to Local Demo Mode.');
      }

      function restoreDemoSession() {
        const sess = loadDemoSession();
        if (sess && sess.email) {
          currentUser = sess;
          currentProfile = {
            id: sess.id,
            full_name: sess.full_name,
            neighborhood: sess.neighborhood || '',
            phone: sess.phone || ''
          };
        } else {
          currentUser = null;
          currentProfile = null;
        }
      }

      function isRequestMine(req) {
        if (isLiveMode) return req.isMine;
        return Boolean(currentUser && (req.userId === currentUser.id || req.isMine));
      }

      function isOfferMine(off) {
        if (isLiveMode) return off.isMine;
        return Boolean(currentUser && (off.userId === currentUser.id || off.isMine));
      }

      // Filtering & sorting
      function getFilteredRequests() {
        const q = searchQuery.trim().toLowerCase();
        const filtered = state.requests.filter((req) => {
          if (activeTab === 'mine' && !isRequestMine(req)) return false;
          if (activeTab === 'offers' && !req.offers.some((o) => isOfferMine(o))) return false;
          if (activeType !== 'all' && req.requestType !== activeType) return false;
          if (activeCategory !== 'all' && req.category !== activeCategory) return false;
          if (activeStatus !== 'all' && req.status !== activeStatus) return false;
          if (q) {
            const hay = [
              req.title,
              req.description,
              req.location,
              req.author,
              req.requestType,
              getCategory(req.category).label
            ].join(' ').toLowerCase();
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
            ? 'bg-brand-blue text-white border-brand-blue shadow-sm'
            : 'bg-white text-brand-blue-navy border-blue-100 hover:bg-brand-blue-soft';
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
        const mine = state.requests.filter((r) => isRequestMine(r)).length;
        const myOffers = state.requests.filter((r) => r.offers.some((o) => isOfferMine(o))).length;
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
            btn.classList.add('bg-white', 'text-brand-blue', 'shadow-sm');
            btn.classList.remove('text-brand-muted', 'hover:text-brand-blue-navy');
          } else {
            btn.classList.remove('bg-white', 'text-brand-blue', 'shadow-sm');
            btn.classList.add('text-brand-muted', 'hover:text-brand-blue-navy');
          }
        });

        document.getElementById('heroBanner').classList.toggle('hidden', activeTab !== 'all');

        const heading = document.getElementById('feedHeading');
        const subheading = document.getElementById('feedSubheading');
        if (activeTab === 'all') {
          heading.textContent = 'Public Career Support Board';
          subheading.textContent = 'Requests are strictly for finding an internship or a job. Contact anyone you can refer, review, or guide.';
        } else if (activeTab === 'mine') {
          heading.textContent = 'My Career Support Requests';
          subheading.textContent = 'Manage your internship or job search posts and review offers from helpers.';
        } else {
          heading.textContent = 'People I Offered to Support';
          subheading.textContent = 'All job and internship requests where you reached out to help.';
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
          if (activeTab === 'mine' && !currentUser) {
            emptyTitle.textContent = 'Sign in to view your requests';
            emptyDesc.textContent = 'Log in or create an account to post internship/job support requests and manage them.';
          } else if (activeTab === 'mine' && state.requests.every((r) => !isRequestMine(r))) {
            emptyTitle.textContent = "You haven't posted a request yet";
            emptyDesc.textContent = 'Looking for an internship or a job? Post your request so the community can support you.';
          } else if (activeTab === 'offers' && state.requests.every((r) => !r.offers.some((o) => isOfferMine(o)))) {
            emptyTitle.textContent = "You haven't offered support yet";
            emptyDesc.textContent = 'Browse the Public Board and click "Offer Support" on any request to help someone land a role.';
          } else {
            emptyTitle.textContent = 'No matching career requests';
            emptyDesc.textContent = 'Try clearing your filters or post a new internship or job search request.';
          }
          return;
        }

        empty.classList.add('hidden');
        grid.innerHTML = list.map((req) => {
          const cat = getCategory(req.category);
          const typeInfo = TYPE_META[req.requestType] || TYPE_META.job;
          const urg = URGENCY_META[req.urgency] || URGENCY_META.soon;
          const isHelped = req.status === 'helped';
          const mine = isRequestMine(req);
          const offerCount = req.offers.length;
          const hasMyOffer = req.offers.some((o) => isOfferMine(o));

          return `
            <article class="bg-white rounded-2xl border ${isHelped ? 'border-blue-100/80 opacity-85' : 'border-blue-100'} p-5 flex flex-col justify-between gap-4 card-hover">
              <div class="space-y-3">
                <!-- Opportunity Type & Status -->
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${typeInfo.badge}">
                      <i data-lucide="${typeInfo.icon}" class="w-3 h-3"></i>
                      ${typeInfo.label}
                    </span>
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${cat.badge}">
                      ${escapeHtml(cat.label)}
                    </span>
                  </div>
                  <div class="flex items-center gap-1">
                    ${mine ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-brand-blue-navy">Yours</span>' : ''}
                    ${isHelped
                      ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-600 text-white"><i data-lucide="check" class="w-3 h-3"></i>Supported</span>'
                      : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${urg.badge}"><span class="w-1.5 h-1.5 rounded-full ${urg.dot}"></span>${urg.label}</span>`
                    }
                  </div>
                </div>

                <div>
                  <h3 class="font-bold text-[15px] text-brand-blue-navy leading-snug line-clamp-2">${escapeHtml(req.title)}</h3>
                  <p class="mt-1.5 text-sm text-brand-muted leading-relaxed line-clamp-3">${escapeHtml(req.description)}</p>
                </div>

                <div class="flex items-center gap-2.5 pt-1">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarColor(req.author)}">
                    ${escapeHtml(initials(req.author))}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="text-xs font-semibold text-brand-blue-navy truncate">${escapeHtml(req.author)}</div>
                    <div class="text-[11px] text-brand-muted flex items-center gap-1 truncate">
                      <i data-lucide="map-pin" class="w-3 h-3 shrink-0 text-brand-blue"></i>
                      <span class="truncate">${escapeHtml(req.location)}</span>
                      <span>·</span>
                      <span class="shrink-0">${timeAgo(req.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="pt-3 border-t border-blue-50 flex items-center justify-between gap-2">
                <div class="text-xs font-medium text-brand-muted flex items-center gap-1">
                  <i data-lucide="users" class="w-3.5 h-3.5 text-brand-blue"></i>
                  <span>${offerCount} ${offerCount === 1 ? 'offer' : 'offers'}</span>
                  ${hasMyOffer ? '<span class="text-brand-blue font-semibold">· Sent</span>' : ''}
                </div>
                <button
                  type="button"
                  data-open-id="${escapeHtml(req.id)}"
                  class="btn-open-detail inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    isHelped || mine
                      ? 'bg-brand-blue-soft hover:bg-blue-100 text-brand-blue-navy border border-blue-200'
                      : 'bg-brand-blue hover:bg-brand-blue-hover text-white shadow-sm'
                  }"
                >
                  <i data-lucide="${isHelped || mine ? 'eye' : 'handshake'}" class="w-3.5 h-3.5"></i>
                  <span>${isHelped ? 'View Details' : mine ? 'Manage' : 'Offer Support'}</span>
                </button>
              </div>
            </article>
          `;
        }).join('');

        grid.querySelectorAll('.btn-open-detail').forEach((btn) => {
          btn.addEventListener('click', () => openDetailModal(btn.getAttribute('data-open-id')));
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
      // AUTH MODAL (works in BOTH Supabase Live & Local Demo Mode!)
      // ============================================================
      function setAuthMode(mode) {
        authMode = mode;
        const isSignup = mode === 'signup';
        document.getElementById('tabAuthLogin').className = !isSignup
          ? 'py-1.5 rounded-lg text-sm font-semibold transition bg-white text-brand-blue shadow-sm'
          : 'py-1.5 rounded-lg text-sm font-semibold transition text-brand-muted hover:text-brand-blue-navy';
        document.getElementById('tabAuthSignup').className = isSignup
          ? 'py-1.5 rounded-lg text-sm font-semibold transition bg-white text-brand-blue shadow-sm'
          : 'py-1.5 rounded-lg text-sm font-semibold transition text-brand-muted hover:text-brand-blue-navy';
        document.getElementById('authNameWrap').classList.toggle('hidden', !isSignup);
        document.getElementById('authExtraWrap').classList.toggle('hidden', !isSignup);
        document.getElementById('authFullName').required = isSignup;
        document.getElementById('btnAuthSubmit').textContent = isSignup ? 'Create Account' : 'Log In';
        document.getElementById('authModalTitle').textContent = isSignup ? 'Create Account' : 'Sign In';
        document.getElementById('authMessage').classList.add('hidden');

        const hintEl = document.getElementById('authModeHint');
        if (isLiveMode) {
          hintEl.textContent = 'Authenticated securely via Supabase Auth.';
        } else {
          hintEl.textContent = 'Demo Mode: Your account is saved locally in your browser so you can test sign-up, login, posting, and offers right away.';
        }
      }

      function showAuthMessage(msg, isError) {
        const el = document.getElementById('authMessage');
        el.textContent = msg;
        el.className = isError
          ? 'text-xs font-medium rounded-xl px-3.5 py-2.5 border text-red-700 bg-red-50 border-red-200'
          : 'text-xs font-medium rounded-xl px-3.5 py-2.5 border text-blue-800 bg-blue-50 border-blue-200';
      }

      function openAuthModal(defaultMode) {
        const signedIn = Boolean(currentUser);
        document.getElementById('authSignedOutView').classList.toggle('hidden', signedIn);
        document.getElementById('authSignedInView').classList.toggle('hidden', !signedIn);
        if (signedIn) {
          document.getElementById('authModalTitle').textContent = 'Your Account';
          document.getElementById('authModalSub').textContent = isLiveMode
            ? 'Signed in live via Supabase.'
            : 'Signed in locally (Demo Mode).';
          const displayName = currentProfile?.full_name || currentUser.email.split('@')[0];
          document.getElementById('accountAvatar').textContent = initials(displayName);
          document.getElementById('accountName').textContent = displayName;
          document.getElementById('accountEmail').textContent = currentUser.email;
          const metaParts = [currentProfile?.neighborhood, currentProfile?.phone].filter(Boolean);
          document.getElementById('accountMeta').textContent = metaParts.join(' · ') || 'Community member';
        } else {
          document.getElementById('authModalSub').textContent = 'Create a free account to post requests and connect with mentors.';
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

      async function handleGoogleAuth() {
        if (isLiveMode && sb) {
          const { error } = await sb.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: window.location.origin }
          });
          if (error) showAuthMessage(error.message || 'Google sign-in failed.', true);
        } else {
          showAuthMessage('Google OAuth requires connecting Supabase in Database settings. Use email/password above to test Demo Mode.', false);
        }
      }

      async function handleAuthSubmit(e) {
        e.preventDefault();
        const email = document.getElementById('authEmail').value.trim().toLowerCase();
        const password = document.getElementById('authPassword').value;
        const fullName = document.getElementById('authFullName').value.trim();
        const neighborhood = document.getElementById('authNeighborhood').value.trim();
        const phone = document.getElementById('authPhone').value.trim();
        const btn = document.getElementById('btnAuthSubmit');

        btn.disabled = true;
        document.getElementById('authMessage').classList.add('hidden');

        try {
          if (isLiveMode && sb) {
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
          } else {
            // Local Demo Mode authentication
            const users = loadDemoUsers();
            if (authMode === 'signup') {
              if (!fullName) throw new Error('Please enter your full name.');
              if (users.some((u) => u.email === email)) {
                throw new Error('An account with this email already exists. Try logging in.');
              }
              const newUser = {
                id: 'demo-user-' + Date.now(),
                email,
                password,
                full_name: fullName,
                neighborhood,
                phone
              };
              users.push(newUser);
              saveDemoUsers(users);
              const { password: _pw, ...safeUser } = newUser;
              saveDemoSession(safeUser);
              restoreDemoSession();
              closeAuthModal();
              updateConnectionBanner();
              render();
              showToast('Welcome to aji nt3awno, ' + fullName + '!');
            } else {
              const found = users.find((u) => u.email === email && u.password === password);
              if (!found) {
                throw new Error('Invalid email or password. Switch to "Create Account" if you are new.');
              }
              const { password: _pw, ...safeUser } = found;
              saveDemoSession(safeUser);
              restoreDemoSession();
              closeAuthModal();
              updateConnectionBanner();
              render();
              showToast('Welcome back, ' + safeUser.full_name + '!');
            }
          }
          document.getElementById('authForm').reset();
        } catch (err) {
          showAuthMessage(err.message || 'Authentication failed.', true);
        } finally {
          btn.disabled = false;
        }
      }

      async function handleSignOut() {
        if (isLiveMode && sb) {
          await sb.auth.signOut();
          currentUser = null;
          currentProfile = null;
          await fetchRequestsFromSupabase();
        } else {
          saveDemoSession(null);
          currentUser = null;
          currentProfile = null;
        }
        closeAuthModal();
        updateConnectionBanner();
        render();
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
          if (method === 'linkedin') {
            label.textContent = 'LinkedIn / Portfolio URL *';
            input.placeholder = 'https://linkedin.com/in/yourname';
            input.type = 'text';
          } else if (method === 'whatsapp') {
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
        if (!currentUser) {
          openAuthModal('login');
          showToast('Please sign in first to post a career support request.');
          return;
        }
        document.getElementById('postFormError').classList.add('hidden');
        const nameInput = document.getElementById('reqName');
        const locInput = document.getElementById('reqLocation');

        nameInput.value = currentProfile?.full_name || currentUser.email.split('@')[0];
        nameInput.readOnly = true;
        if (!locInput.value && currentProfile?.neighborhood) locInput.value = currentProfile.neighborhood;

        syncContactFieldVisibility();
        document.getElementById('postModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        setTimeout(() => document.getElementById('reqTitle').focus(), 50);
        if (window.lucide) lucide.createIcons();
      }

      function closePostModal() {
        document.getElementById('postModal').classList.add('hidden');
        document.body.style.overflow = '';
      }

      async function handlePostSubmit(e) {
        e.preventDefault();
        if (!currentUser) {
          openAuthModal('login');
          return;
        }
        const requestType = document.querySelector('input[name="reqType"]:checked')?.value || 'internship';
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
          if (isLiveMode && sb) {
            const { error } = await sb.from('requests').insert({
              user_id: currentUser.id,
              request_type: requestType,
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
              userId: currentUser.id,
              requestType,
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
            saveDemoState();
          }

          document.getElementById('postForm').reset();
          closePostModal();

          activeTab = 'all';
          activeType = 'all';
          activeCategory = 'all';
          activeStatus = 'all';
          searchQuery = '';
          document.getElementById('searchInput').value = '';
          document.getElementById('btnClearSearch').classList.add('hidden');
          document.getElementById('typeFilter').value = 'all';
          document.getElementById('statusFilter').value = 'all';

          render();
          showToast('Your career support request is now live!');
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
        if (currentUser) {
          offerNameInput.value = currentProfile?.full_name || currentUser.email.split('@')[0];
          offerNameInput.readOnly = true;
          if (!offerContactInput.value) {
            offerContactInput.value = currentProfile?.phone || currentUser.email;
          }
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
        const typeInfo = TYPE_META[req.requestType] || TYPE_META.job;
        const urg = URGENCY_META[req.urgency] || URGENCY_META.soon;
        const isHelped = req.status === 'helped';
        const mine = isRequestMine(req);

        document.getElementById('detailBadges').innerHTML = `
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${typeInfo.badge}">
            <i data-lucide="${typeInfo.icon}" class="w-3 h-3"></i>
            ${typeInfo.label}
          </span>
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${cat.badge}">
            ${escapeHtml(cat.label)}
          </span>
          ${isHelped
            ? '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-600 text-white"><i data-lucide="check" class="w-3 h-3"></i>Supported</span>'
            : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${urg.badge}"><span class="w-1.5 h-1.5 rounded-full ${urg.dot}"></span>${urg.label}</span>`
          }
        `;

        document.getElementById('detailTitle').textContent = req.title;
        document.getElementById('detailMeta').innerHTML = `
          <span class="inline-flex items-center gap-1 font-medium text-brand-blue-navy"><i data-lucide="user" class="w-3.5 h-3.5 text-brand-blue"></i>${escapeHtml(req.author)}</span>
          <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-blue"></i>${escapeHtml(req.location)}</span>
          <span class="inline-flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5"></i>Posted ${timeAgo(req.createdAt)}</span>
        `;
        document.getElementById('detailDesc').textContent = req.description;
        document.getElementById('detailAuthorName').textContent = req.author;

        const contactBadge = document.getElementById('detailContactTypeBadge');
        const contactBox = document.getElementById('detailContactDirect');
        if (req.contactMethod === 'linkedin' && req.contactValue) {
          contactBadge.textContent = 'LinkedIn / Portfolio';
          contactBox.innerHTML = `
            <span class="text-xs sm:text-sm font-semibold text-brand-blue-navy bg-white border border-blue-200 px-3 py-1.5 rounded-xl break-all">${escapeHtml(req.contactValue)}</span>
            <button type="button" id="btnCopyContact" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-white hover:bg-blue-50 text-brand-blue-navy border border-blue-200 transition">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>Copy
            </button>
            <a href="${escapeHtml(safeUrl(req.contactValue))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white transition">
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>Open Profile
            </a>
          `;
          document.getElementById('btnCopyContact').addEventListener('click', () => copyToClipboard(req.contactValue, 'Profile link'));
        } else if (req.contactMethod === 'whatsapp' && req.contactValue) {
          const waDigits = req.contactValue.replace(/[^\d]/g, '');
          contactBadge.textContent = 'WhatsApp / Phone';
          contactBox.innerHTML = `
            <span class="text-sm font-bold text-brand-blue-navy bg-white border border-blue-200 px-3 py-1.5 rounded-xl">${escapeHtml(req.contactValue)}</span>
            <button type="button" id="btnCopyContact" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-white hover:bg-blue-50 text-brand-blue-navy border border-blue-200 transition">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>Copy
            </button>
            <a href="https://wa.me/${encodeURIComponent(waDigits)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white transition">
              <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>Open WhatsApp
            </a>
          `;
          document.getElementById('btnCopyContact').addEventListener('click', () => copyToClipboard(req.contactValue, 'Phone number'));
        } else if (req.contactMethod === 'email' && req.contactValue) {
          contactBadge.textContent = 'Email';
          contactBox.innerHTML = `
            <span class="text-sm font-bold text-brand-blue-navy bg-white border border-blue-200 px-3 py-1.5 rounded-xl break-all">${escapeHtml(req.contactValue)}</span>
            <button type="button" id="btnCopyContact" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-white hover:bg-blue-50 text-brand-blue-navy border border-blue-200 transition">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>Copy
            </button>
            <a href="mailto:${encodeURIComponent(req.contactValue)}?subject=${encodeURIComponent('aji nt3awno: ' + req.title)}" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white transition">
              <i data-lucide="mail" class="w-3.5 h-3.5"></i>Send Email
            </a>
          `;
          document.getElementById('btnCopyContact').addEventListener('click', () => copyToClipboard(req.contactValue, 'Email address'));
        } else {
          contactBadge.textContent = 'In-app message';
          contactBox.innerHTML = `<p class="text-xs text-brand-blue-navy font-medium">Use the "Offer Support" form below to reach ${escapeHtml(req.author)} directly.</p>`;
        }

        const ownerBar = document.getElementById('ownerActionsBar');
        if (mine) {
          ownerBar.classList.remove('hidden');
          ownerBar.classList.add('flex');
          document.getElementById('btnToggleStatus').textContent = isHelped ? 'Reopen Request' : 'Mark as Supported';
        } else {
          ownerBar.classList.add('hidden');
          ownerBar.classList.remove('flex');
        }

        document.getElementById('offerFormSection').classList.toggle('hidden', isHelped);
        const needLoginForOffer = !currentUser;
        document.getElementById('offerLoginPrompt').classList.toggle('hidden', !needLoginForOffer);
        document.getElementById('offerForm').classList.toggle('hidden', needLoginForOffer);

        document.getElementById('detailOffersCount').textContent = req.offers.length + (req.offers.length === 1 ? ' response' : ' responses');
        const offersList = document.getElementById('detailOffersList');
        if (req.offers.length === 0) {
          offersList.innerHTML = `<div class="text-xs text-brand-muted bg-brand-canvas rounded-xl px-4 py-4 text-center border border-dashed border-blue-200">No offers yet. Be the first to share a referral, review, or lead!</div>`;
        } else {
          offersList.innerHTML = req.offers.map((off) => `
            <div class="rounded-xl bg-brand-blue-soft/60 border border-blue-100 p-3.5 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${avatarColor(off.name)}">${escapeHtml(initials(off.name))}</div>
                  <span class="text-xs font-bold text-brand-blue-navy">${escapeHtml(off.name)}</span>
                  ${isOfferMine(off) ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-brand-blue text-white">You</span>' : ''}
                </div>
                <span class="text-[11px] text-brand-muted">${timeAgo(off.createdAt)}</span>
              </div>
              <p class="text-xs sm:text-sm text-brand-ink leading-relaxed">${escapeHtml(off.message)}</p>
              <div class="text-[11px] font-semibold text-brand-blue flex items-center gap-1 pt-0.5 break-all">
                <i data-lucide="link" class="w-3 h-3 shrink-0"></i>
                <span>Contact: ${escapeHtml(off.contact)}</span>
              </div>
            </div>
          `).join('');
        }
        if (window.lucide) lucide.createIcons();
      }

      async function handleOfferSubmit(e) {
        e.preventDefault();
        if (!currentUser) {
          closeDetailModal();
          openAuthModal('login');
          return;
        }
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
          if (isLiveMode && sb) {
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
              userId: currentUser.id,
              name,
              contact,
              message,
              isMine: true,
              createdAt: Date.now()
            });
            saveDemoState();
            document.getElementById('offerMessage').value = '';
            renderDetailContent(req);
            render();
          }
          showToast('Your support offer was sent to ' + req.author + '!');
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

      // Connect modal
      document.getElementById('btnOpenConnect').addEventListener('click', openConnectModal);
      document.getElementById('btnFooterConnect').addEventListener('click', openConnectModal);
      document.getElementById('btnCloseConnect').addEventListener('click', closeConnectModal);
      document.getElementById('btnCancelConnect').addEventListener('click', closeConnectModal);
      document.getElementById('connectForm').addEventListener('submit', handleConnectSubmit);
      document.getElementById('btnDisconnectSb').addEventListener('click', () => {
        disconnectSupabase();
        closeConnectModal();
      });

      // Auth modal
      document.getElementById('btnOpenAuth').addEventListener('click', () => openAuthModal('login'));
      document.getElementById('btnOfferSignIn').addEventListener('click', () => {
        closeDetailModal();
        openAuthModal('login');
      });
      document.getElementById('btnCloseAuth').addEventListener('click', closeAuthModal);
      document.getElementById('tabAuthLogin').addEventListener('click', () => setAuthMode('login'));
      document.getElementById('tabAuthSignup').addEventListener('click', () => setAuthMode('signup'));
      document.getElementById('btnGoogleAuth').addEventListener('click', handleGoogleAuth);
      document.getElementById('authForm').addEventListener('submit', handleAuthSubmit);
      document.getElementById('btnSignOut').addEventListener('click', handleSignOut);

      // Post modal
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

      document.getElementById('typeFilter').addEventListener('change', (e) => {
        activeType = e.target.value;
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
        activeType = 'all';
        activeCategory = 'all';
        activeStatus = 'all';
        searchQuery = '';
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        document.getElementById('typeFilter').value = 'all';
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
            const { error } = await sb.from('requests').update({ status: nextStatus }).eq('id', req.id);
            if (error) throw error;
            await fetchRequestsFromSupabase();
          } else {
            req.status = nextStatus;
            saveDemoState();
            renderDetailContent(req);
            render();
          }
          showToast(nextStatus === 'helped' ? 'Marked as supported!' : 'Request reopened.');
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
            saveDemoState();
            closeDetailModal();
            render();
          }
          showToast('Request deleted.');
        } catch (err) {
          showToast('Could not delete request: ' + err.message);
        }
      });

      document.getElementById('btnResetDemo').addEventListener('click', () => {
        state = { requests: JSON.parse(JSON.stringify(DEFAULT_REQUESTS)) };
        saveDemoState();
        activeTab = 'all';
        activeType = 'all';
        activeCategory = 'all';
        activeStatus = 'all';
        searchQuery = '';
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        document.getElementById('typeFilter').value = 'all';
        document.getElementById('statusFilter').value = 'all';
        render();
        showToast('Sample career requests restored.');
      });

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

      // Boot
      (async function boot() {
        restoreDemoSession();
        updateConnectionBanner();
        render();
        const savedCfg = loadSavedConfig();
        if (savedCfg) {
          try {
            await initSupabase(savedCfg.url, savedCfg.key);
          } catch (err) {
            showToast('Saved Supabase connection failed — running Demo Mode.');
            restoreDemoSession();
            updateConnectionBanner();
            render();
          }
        }
      })();
    })();
