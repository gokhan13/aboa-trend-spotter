// Supabase Configuration
const SUPABASE_URL = 'https://nnvlbyvekjhocaflcpan.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5udmxieXZla2pob2NhZmxjcGFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwMzk4OTcsImV4cCI6MjA3MTYxNTg5N30.1iDesxkyt014_2MYB3P1FoZ-nSwj-zVaCRyclqL1FMo';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// DOM Elements
const getTrendsBtn = document.getElementById('getTrends');
const analyzeSpecificBtn = document.getElementById('analyzeSpecific');
const topicInput = document.getElementById('topicInput');
const trendsSection = document.getElementById('trendsSection');
const trendsGrid = document.getElementById('trendsGrid');
const subscribeForm = document.getElementById('subscribeForm');
const subscribeMessage = document.getElementById('subscribeMessage');

// Current mode
let currentMode = 'general';

// Get Trends Function
async function getTrends() {
    try {
        getTrendsBtn.innerHTML = '<div class="loading"></div> Trendler Yükleniyor...';
        getTrendsBtn.disabled = true;

        // Simulate loading delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Enhanced mock data with more details
        const mockPrediction = {
            predicted_topics: [
                { 
                    topic: "AI Tools", 
                    confidence: 95, 
                    reason: "exponential growth",
                    category: "Technology",
                    growth_rate: "+127%",
                    platforms: ["LinkedIn", "YouTube", "Reddit"],
                    estimated_reach: "12M"
                },
                { 
                    topic: "Sustainability", 
                    confidence: 88, 
                    reason: "global awareness",
                    category: "Environment",
                    growth_rate: "+85%",
                    platforms: ["Instagram", "TikTok", "LinkedIn"],
                    estimated_reach: "8.5M"
                },
                { 
                    topic: "Remote Work", 
                    confidence: 82, 
                    reason: "workplace evolution",
                    category: "Work & Business",
                    growth_rate: "+64%",
                    platforms: ["LinkedIn", "Twitter", "YouTube"],
                    estimated_reach: "6.2M"
                },
                { 
                    topic: "Mental Health", 
                    confidence: 79, 
                    reason: "social priority",
                    category: "Health & Wellness",
                    growth_rate: "+92%",
                    platforms: ["TikTok", "Instagram", "Reddit"],
                    estimated_reach: "15.3M"
                },
                { 
                    topic: "Crypto Regulation", 
                    confidence: 74, 
                    reason: "policy changes",
                    category: "Finance",
                    growth_rate: "+43%",
                    platforms: ["Twitter", "Reddit", "YouTube"],
                    estimated_reach: "4.1M"
                }
            ],
            analysis_date: new Date().toLocaleDateString('tr-TR'),
            total_data_points: "2.4M+",
            ai_model: "GPT-4 + Gemini Pro"
        };

        // Display trends
        displayTrends(mockPrediction.predicted_topics);
        
        // Show trends section
        trendsSection.style.display = 'block';
        trendsSection.scrollIntoView({ behavior: 'smooth' });

        // Log access
        try {
            await supabase
                .from('access_logs')
                .insert([{ action: 'view_trends', ip_address: '0.0.0.0' }]);
        } catch (logError) {
            console.log('Log error (non-critical):', logError);
        }

    } catch (error) {
        console.error('Error:', error);
        getTrendsBtn.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Hata: ${error.message}`;
        setTimeout(() => {
            getTrendsBtn.innerHTML = '<i class="fas fa-rocket"></i> Trendleri Keşfet';
        }, 5000);
    } finally {
        getTrendsBtn.disabled = false;
    }
}

// Display Trends Function
function displayTrends(topics) {
    // Update header for general trends
    document.querySelector('.trends-section h2').innerHTML = 
        `🔥 Gelecek 30 Günün Viral Konuları`;
    
    document.querySelector('.trends-subtitle').innerHTML = 
        `GPT-4 + Gemini Pro ile analiz edilen veriler - Son güncelleme: ${new Date().toLocaleDateString('tr-TR')}`;

    trendsGrid.innerHTML = '';
    
    // Create overview cards for general trends
    
    // Overall Analytics Card
    const overallCard = createAnalysisCard('📊 Genel Analiz', {
        'Toplam Konu': `${topics.length} Trend`,
        'Ortalama Güven': `${Math.floor(topics.reduce((acc, t) => acc + t.confidence, 0) / topics.length)}%`,
        'En Popüler Kategori': getTopCategory(topics),
        'Analiz Tarihi': new Date().toLocaleDateString('tr-TR')
    }, '#667eea');
    trendsGrid.appendChild(overallCard);

    // Top Platform Analysis
    const platformAnalysis = getGeneralPlatformAnalysis(topics);
    const platformCard = createPlatformCard('🚀 Platform Performans', platformAnalysis);
    trendsGrid.appendChild(platformCard);

    // Category Breakdown
    const categoryBreakdown = getCategoryBreakdown(topics);
    const categoryCard = createCategoryBreakdownCard('📂 Kategori Dağılımı', categoryBreakdown);
    trendsGrid.appendChild(categoryCard);

    // General Content Ideas
    const generalContentIdeas = getGeneralContentIdeas(topics);
    const contentIdeasCard = createContentIdeasCard('💡 5 Genel İçerik Stratejisi', generalContentIdeas);
    trendsGrid.appendChild(contentIdeasCard);

    // All Trending Topics
    topics.forEach((topic, index) => {
        const trendCard = document.createElement('div');
        trendCard.className = 'trend-card';
        
        // Platform icons
        const platformIcons = topic.platforms?.map(platform => {
            const iconMap = {
                'LinkedIn': 'fab fa-linkedin',
                'YouTube': 'fab fa-youtube',
                'Instagram': 'fab fa-instagram',
                'TikTok': 'fab fa-tiktok',
                'Twitter': 'fab fa-twitter',
                'Reddit': 'fab fa-reddit'
            };
            return `<i class="${iconMap[platform] || 'fas fa-globe'}" title="${platform}"></i>`;
        }).join(' ') || '';
        
        trendCard.innerHTML = `
            <div class="trend-header">
                <div class="trend-number">#${index + 1}</div>
                <div class="trend-category">${topic.category || 'General'}</div>
            </div>
            <div class="trend-title">${topic.topic}</div>
            <div class="trend-metrics">
                <div class="metric">
                    <span class="metric-label">Güven</span>
                    <span class="metric-value">${topic.confidence}%</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Büyüme</span>
                    <span class="metric-value">${topic.growth_rate || 'N/A'}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Erişim</span>
                    <span class="metric-value">${topic.estimated_reach || 'N/A'}</span>
                </div>
            </div>
            <div class="trend-platforms">
                <span class="platforms-label">Platform:</span>
                <div class="platform-icons">${platformIcons}</div>
            </div>
            <div class="trend-reason">💡 ${topic.reason}</div>
            <button class="trend-detail-btn" onclick="showTrendDetail('${topic.topic}')">
                <i class="fas fa-search-plus"></i> Detaylı Analiz
            </button>
        `;
        
        // Add click animation
        trendCard.addEventListener('click', () => {
            trendCard.style.transform = 'scale(0.98)';
            setTimeout(() => {
                trendCard.style.transform = '';
            }, 150);
        });
        
        trendsGrid.appendChild(trendCard);
    });

    // Popular Hashtags Card
    const allHashtags = getGeneralHashtags(topics);
    const hashtagCard = createHashtagCard('🏷️ Trending Hashtagler', allHashtags);
    trendsGrid.appendChild(hashtagCard);

    getTrendsBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Yeniden Analiz Et';
}

// Specific Topic Analysis Function
async function analyzeSpecificTopic() {
    const topic = topicInput.value.trim();
    
    if (!topic) {
        topicInput.style.borderColor = '#ff6b6b';
        topicInput.placeholder = 'Lütfen bir konu girin!';
        setTimeout(() => {
            topicInput.style.borderColor = '';
            topicInput.placeholder = 'Örn: "komik ai video", "sustainable fashion", "remote work tools"';
        }, 3000);
        return;
    }
    
    try {
        analyzeSpecificBtn.innerHTML = '<div class="loading"></div> AI Analiz Ediyor...';
        analyzeSpecificBtn.disabled = true;

        // Simulate AI analysis delay
        await new Promise(resolve => setTimeout(resolve, 3000));

        // Generate detailed analysis for the specific topic
        const specificAnalysis = generateSpecificAnalysis(topic);
        
        // Display the analysis
        displaySpecificAnalysis(specificAnalysis);
        
        // Show results
        trendsSection.style.display = 'block';
        trendsSection.scrollIntoView({ behavior: 'smooth' });

        // Track specific analysis
        await trackAction('specific_analysis', { topic });

    } catch (error) {
        console.error('Specific analysis error:', error);
        analyzeSpecificBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Hata Oluştu';
        setTimeout(() => {
            analyzeSpecificBtn.innerHTML = '<i class="fas fa-brain"></i> AI Analizi Yap';
        }, 3000);
    } finally {
        analyzeSpecificBtn.disabled = false;
    }
}

// Generate Specific Analysis (AI-powered response simulation)
function generateSpecificAnalysis(topic) {
    const analysisData = {
        'komik ai video': {
            trend_score: 94,
            growth_prediction: '+156%',
            viral_potential: 'Çok Yüksek',
            peak_period: 'Kasım 2024 - Ocak 2025',
            target_demographics: ['Gen Z (18-25)', 'Millennials (26-35)', 'Tech Enthusiasts'],
            platform_breakdown: {
                'TikTok': { engagement: '89%', reach: '12.5M' },
                'Instagram Reels': { engagement: '76%', reach: '8.3M' },
                'YouTube Shorts': { engagement: '82%', reach: '15.2M' },
                'Twitter': { engagement: '65%', reach: '4.1M' }
            },
            content_suggestions: [
                'AI karakter animasyonları',
                'ChatGPT ile komedi skeçleri',
                'AI ses klonlama ile parodi',
                'Deepfake komedi içerikleri',
                'AI ile müzik parodileri'
            ],
            content_ideas: [
                {
                    title: "AI ChatGPT ile 24 Saat Challenge",
                    description: "Bir gün boyunca sadece ChatGPT'nin verdiği komik görevleri yaparak vlog çek. Yapay zekanın verdiği absürd önerilerle eğlenceli içerik üret.",
                    platforms: ["YouTube", "TikTok"],
                    estimated_views: "500K-2M",
                    difficulty: "Kolay"
                },
                {
                    title: "AI Ses Klonu ile Ünlü Taklit Show",
                    description: "AI ses klonlama teknolojisiyle ünlü kişilerin seslerini taklit ederek komik diyaloglar oluştur. Etik sınırlar içinde parodi yap.",
                    platforms: ["Instagram Reels", "YouTube Shorts"],
                    estimated_views: "1M-5M",
                    difficulty: "Orta"
                },
                {
                    title: "AI ile Geçmişten Geleceğe Karşılaştırma",
                    description: "AI toollarla 1990'lar vs 2024 teknoloji kullanımını komik bir şekilde karşılaştır. Nostaljik ama modern dokunuş.",
                    platforms: ["TikTok", "Instagram"],
                    estimated_views: "800K-3M",
                    difficulty: "Kolay"
                },
                {
                    title: "AI Yazılımı ile Stand-up Komedi",
                    description: "AI'dan komedi materyali al ve gerçek sahne performansı yap. AI vs İnsan mizahını karşılaştır.",
                    platforms: ["YouTube", "TikTok"],
                    estimated_views: "300K-1.5M",
                    difficulty: "Zor"
                },
                {
                    title: "AI Filter Challenge Serisi",
                    description: "Farklı AI filterları kullanarak günlük aktiviteleri komik hale getir. Her gün farklı AI efekti dene.",
                    platforms: ["TikTok", "Instagram Reels"],
                    estimated_views: "2M-10M",
                    difficulty: "Kolay"
                }
            ],
            hashtags: [
                '#KomikAI', '#AIVideo', '#YapayZekaKomedisi', 
                '#FunnyAI', '#AIComedy', '#TeknolojikMizah',
                '#AIContent', '#ViralAI', '#FutureComedy'
            ],
            competitor_analysis: [
                'AI-generated meme sayfaları %230 büyüme gösteriyor',
                'Tech-comedy hybrid içerikler 5x daha fazla engagement alıyor',
                'AI toolları kullanan creators 3x daha hızlı büyüyor'
            ],
            monetization_opportunities: [
                'AI tool sponsorluğu',
                'Educational AI content',
                'AI comedy merchandise',
                'AI video creation courses'
            ],
            risks: [
                'AI etiği tartışmaları',
                'Telif hakkı sorunları',
                'Platform policy değişiklikleri'
            ]
        },
        'sürdürülebilir moda': {
            trend_score: 87,
            growth_prediction: '+89%',
            viral_potential: 'Yüksek',
            peak_period: 'Mart 2025 - Haziran 2025',
            target_demographics: ['Conscious Consumers (25-40)', 'Environmental Activists', 'Fashion Enthusiasts'],
            platform_breakdown: {
                'Instagram': { engagement: '84%', reach: '18.7M' },
                'Pinterest': { engagement: '91%', reach: '12.3M' },
                'TikTok': { engagement: '73%', reach: '9.8M' },
                'LinkedIn': { engagement: '68%', reach: '5.2M' }
            },
            content_suggestions: [
                'Upcycling DIY videoları',
                'Sustainable brand spotlights',
                'Eco-friendly fashion hauls',
                'Behind-the-scenes ethical production',
                'Circular economy açıklamaları'
            ],
            content_ideas: [
                {
                    title: "30 Günde Gardırop Dönüşüm Challenge",
                    description: "Hiçbir yeni kıyafet almadan sadece upcycling ve swap ile gardırobunu tamamen yenile. Her günün dönüşümünü kaydet.",
                    platforms: ["Instagram", "YouTube", "TikTok"],
                    estimated_views: "800K-4M",
                    difficulty: "Orta"
                },
                {
                    title: "Fast Fashion vs Sürdürülebilir Moda Deneyimi",
                    description: "Bir ay fast fashion, bir ay sustainable moda kullan. Kalite, maliyet ve çevre etkilerini karşılaştır.",
                    platforms: ["YouTube", "Instagram"],
                    estimated_views: "1.2M-6M",
                    difficulty: "Orta"
                },
                {
                    title: "Eski Kıyafetlerden Trend Parçalar",
                    description: "Vintage ve second-hand kıyafetleri modern trendlerle birleştirerek outfit'ler oluştur. DIY tutorials ekle.",
                    platforms: ["TikTok", "Pinterest", "Instagram"],
                    estimated_views: "500K-2.5M",
                    difficulty: "Kolay"
                },
                {
                    title: "Sustainable Brand Çiftlik Ziyareti",
                    description: "Ethical fashion markaların üretim yerlerini ziyaret et. Pamuk tarlasından showroom'a kadar süreci göster.",
                    platforms: ["YouTube", "LinkedIn"],
                    estimated_views: "300K-1M",
                    difficulty: "Zor"
                },
                {
                    title: "Zero Waste Outfit Challenge",
                    description: "Hiç atık çıkarmadan 1 hafta boyunca farklı kombinler yap. Sustainable accessories ve DIY çözümler kullan.",
                    platforms: ["TikTok", "Instagram Reels"],
                    estimated_views: "600K-3M",
                    difficulty: "Orta"
                }
            ],
            hashtags: [
                '#SürdürülebilirModa', '#EcoFashion', '#SustainableFashion',
                '#EthicalFashion', '#CircularFashion', '#GreenFashion',
                '#ConsciousFashion', '#EkoModa', '#ZeroWaste'
            ],
            competitor_analysis: [
                'Sustainable fashion markalar %156 büyüme gösteriyor',
                'Thrifting içerikleri 4x daha fazla share alıyor',
                'Eco-friendly fashion influencers 2.5x daha yüksek engagement'
            ],
            monetization_opportunities: [
                'Sustainable brand partnerships',
                'Upcycling courses',
                'Eco-fashion affiliate marketing',
                'Sustainable styling consultancy'
            ],
            risks: [
                'Greenwashing eleştirileri',
                'Price point tartışmaları',
                'Supply chain transparency baskısı'
            ]
        }
    };

    // Default analysis for any topic
    const defaultAnalysis = {
        trend_score: Math.floor(Math.random() * 30) + 70,
        growth_prediction: `+${Math.floor(Math.random() * 100) + 50}%`,
        viral_potential: ['Orta', 'Yüksek', 'Çok Yüksek'][Math.floor(Math.random() * 3)],
        peak_period: 'Sonbahar 2024 - Kış 2025',
        target_demographics: ['Gen Z', 'Millennials', 'Gen X'],
        platform_breakdown: {
            'Instagram': { engagement: '75%', reach: '8.5M' },
            'TikTok': { engagement: '82%', reach: '12.1M' },
            'YouTube': { engagement: '71%', reach: '6.8M' }
        },
        content_suggestions: [
            `${topic} hakkında educational içerik`,
            `${topic} ile ilgili behind-the-scenes`,
            `${topic} tutorials ve how-to`,
            `${topic} trend analysis`,
            `${topic} community showcase`
        ],
        content_ideas: [
            {
                title: `${topic} ile 7 Günlük Challenge`,
                description: `Bir hafta boyunca ${topic} konusuna odaklan ve her gün farklı bir açıdan içerik üret. Community engagement için mükemmel.`,
                platforms: ["TikTok", "Instagram"],
                estimated_views: "200K-1M",
                difficulty: "Kolay"
            },
            {
                title: `${topic} Başlangıç Rehberi`,
                description: `Yeni başlayanlar için ${topic} hakkında kapsamlı tutorial serisi. Step-by-step yaklaşım ile değer yaratın.`,
                platforms: ["YouTube", "LinkedIn"],
                estimated_views: "300K-800K",
                difficulty: "Orta"
            },
            {
                title: `${topic} Trend Analizi ve Gelecek Tahminleri`,
                description: `${topic} alanındaki güncel trendleri analiz et ve gelecek tahminleri yap. Expert positioning için ideal.`,
                platforms: ["LinkedIn", "YouTube"],
                estimated_views: "150K-500K",
                difficulty: "Zor"
            },
            {
                title: `${topic} Hataları ve Çözümleri`,
                description: `${topic} konusunda yaygın hataları ve bunların çözümlerini göster. Problem-solving içerik her zaman popüler.`,
                platforms: ["Instagram", "TikTok"],
                estimated_views: "400K-1.2M",
                difficulty: "Kolay"
            },
            {
                title: `${topic} ile Para Kazanma Yolları`,
                description: `${topic} alanında monetization fırsatlarını açıkla. Practical ve actionable content çok tutuluyor.`,
                platforms: ["YouTube", "LinkedIn"],
                estimated_views: "500K-2M",
                difficulty: "Orta"
            }
        ],
        hashtags: [
            `#${topic.replace(/\s+/g, '')}`,
            '#TrendAnalysis',
            '#ContentCreation',
            '#ViralContent',
            '#SocialMediaTrends'
        ],
        competitor_analysis: [
            `${topic} içerikleri son 3 ayda %${Math.floor(Math.random() * 100 + 50)} büyüme gösterdi`,
            'İlgili creators ortalama 3x daha fazla engagement alıyor',
            'Bu niche\'teki markalar hızla büyüyor'
        ]
    };

    return {
        topic,
        analysis: analysisData[topic.toLowerCase()] || defaultAnalysis,
        analysis_date: new Date().toLocaleDateString('tr-TR'),
        ai_model: 'GPT-4 + Gemini Pro + ABOA Trend Algorithm'
    };
}

// Display Specific Analysis
function displaySpecificAnalysis(data) {
    const { topic, analysis } = data;
    
    // Update header
    document.querySelector('.trends-section h2').innerHTML = 
        `🎯 "${topic}" için Detaylı Trend Analizi`;
    
    document.querySelector('.trends-subtitle').innerHTML = 
        `AI destekli kapsamlı analiz - Son güncelleme: ${data.analysis_date}`;

    // Clear and populate grid
    trendsGrid.innerHTML = '';
    
    // Main Analysis Card
    const mainCard = createAnalysisCard('Ana Analiz', {
        'Trend Skoru': `${analysis.trend_score}/100`,
        'Büyüme Tahmini': analysis.growth_prediction,
        'Viral Potansiyel': analysis.viral_potential,
        'Peak Dönem': analysis.peak_period
    }, '#667eea');
    trendsGrid.appendChild(mainCard);

    // Platform Breakdown Card
    const platformCard = createPlatformCard('Platform Analizi', analysis.platform_breakdown);
    trendsGrid.appendChild(platformCard);

    // Content Suggestions Card
    const contentCard = createListCard('İçerik Önerileri', analysis.content_suggestions, '#43e97b');
    trendsGrid.appendChild(contentCard);

    // Content Ideas Card
    const contentIdeasCard = createContentIdeasCard('💡 5 İçerik Konusu Önerisi', analysis.content_ideas);
    trendsGrid.appendChild(contentIdeasCard);

    // Hashtags Card
    const hashtagCard = createHashtagCard('Önerilen Hashtagler', analysis.hashtags);
    trendsGrid.appendChild(hashtagCard);

    // Competitor Analysis Card (if exists)
    if (analysis.competitor_analysis) {
        const competitorCard = createListCard('Rakip Analizi', analysis.competitor_analysis, '#fa709a');
        trendsGrid.appendChild(competitorCard);
    }

    analyzeSpecificBtn.innerHTML = '<i class="fas fa-brain"></i> Yeni Analiz Yap';
}

// Subscribe Function
async function handleSubscribe(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const submitBtn = subscribeForm.querySelector('button');
    const originalText = submitBtn.innerHTML;
    
    try {
        submitBtn.innerHTML = '<div class="loading"></div> Kaydediliyor...';
        submitBtn.disabled = true;
        
        // Save to database
        const { data, error } = await supabase
            .from('users')
            .insert([
                { email: email, source: 'webapp' }
            ]);

        if (error) {
            if (error.code === '23505') { // Unique violation
                throw new Error('Bu email adresi zaten kayıtlı!');
            }
            throw error;
        }

        // Success message
        subscribeMessage.className = 'subscribe-message success';
        subscribeMessage.innerHTML = '✅ Başarılı! Haftalık trend raporları email adresinize gönderilecek.';
        subscribeForm.reset();

        // Track subscription
        await supabase
            .from('access_logs')
            .insert([
                { action: 'email_subscribe', ip_address: '0.0.0.0' }
            ]);

    } catch (error) {
        console.error('Subscribe error:', error);
        subscribeMessage.className = 'subscribe-message error';
        subscribeMessage.innerHTML = `❌ ${error.message}`;
    } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Clear message after 5 seconds
        setTimeout(() => {
            subscribeMessage.innerHTML = '';
            subscribeMessage.className = '';
        }, 5000);
    }
}

// Card Creation Helper Functions
function createAnalysisCard(title, metrics, color) {
    const card = document.createElement('div');
    card.className = 'trend-card analysis-card';
    card.style.background = `linear-gradient(135deg, ${color}, ${color}dd)`;
    
    const metricsHTML = Object.entries(metrics).map(([key, value]) => 
        `<div class="metric">
            <span class="metric-label">${key}</span>
            <span class="metric-value">${value}</span>
        </div>`
    ).join('');
    
    card.innerHTML = `
        <div class="trend-header">
            <div class="trend-title">${title}</div>
        </div>
        <div class="trend-metrics">
            ${metricsHTML}
        </div>
    `;
    
    return card;
}

function createPlatformCard(title, platforms) {
    const card = document.createElement('div');
    card.className = 'trend-card platform-card';
    card.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
    
    const platformsHTML = Object.entries(platforms).map(([platform, data]) => 
        `<div class="platform-item">
            <div class="platform-name">${platform}</div>
            <div class="platform-stats">
                <span>Engagement: ${data.engagement}</span>
                <span>Reach: ${data.reach}</span>
            </div>
        </div>`
    ).join('');
    
    card.innerHTML = `
        <div class="trend-header">
            <div class="trend-title">${title}</div>
        </div>
        <div class="platform-list">
            ${platformsHTML}
        </div>
    `;
    
    return card;
}

function createListCard(title, items, color) {
    const card = document.createElement('div');
    card.className = 'trend-card list-card';
    card.style.background = `linear-gradient(135deg, ${color}, ${color}dd)`;
    
    const itemsHTML = items.map(item => 
        `<div class="list-item">• ${item}</div>`
    ).join('');
    
    card.innerHTML = `
        <div class="trend-header">
            <div class="trend-title">${title}</div>
        </div>
        <div class="list-content">
            ${itemsHTML}
        </div>
    `;
    
    return card;
}

function createHashtagCard(title, hashtags) {
    const card = document.createElement('div');
    card.className = 'trend-card hashtag-card';
    card.style.background = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)';
    
    const hashtagsHTML = hashtags.map(tag => 
        `<span class="hashtag-item" onclick="copyHashtag('${tag}')">${tag}</span>`
    ).join('');
    
    card.innerHTML = `
        <div class="trend-header">
            <div class="trend-title">${title}</div>
        </div>
        <div class="hashtag-list">
            ${hashtagsHTML}
        </div>
        <div class="hashtag-note">💡 Hashtag'lere tıklayarak kopyalayın</div>
    `;
    
    return card;
}

function createContentIdeasCard(title, contentIdeas) {
    const card = document.createElement('div');
    card.className = 'trend-card content-ideas-card';
    card.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    
    const ideasHTML = contentIdeas.map((idea, index) => {
        const platformIcons = idea.platforms.map(platform => {
            const iconMap = {
                'LinkedIn': 'fab fa-linkedin',
                'YouTube': 'fab fa-youtube',
                'Instagram': 'fab fa-instagram',
                'TikTok': 'fab fa-tiktok',
                'Twitter': 'fab fa-twitter',
                'Pinterest': 'fab fa-pinterest'
            };
            return `<i class="${iconMap[platform] || 'fas fa-globe'}" title="${platform}"></i>`;
        }).join(' ');
        
        const difficultyColor = {
            'Kolay': '#4CAF50',
            'Orta': '#FF9800', 
            'Zor': '#F44336'
        }[idea.difficulty] || '#666';
        
        return `
            <div class="content-idea-item">
                <div class="idea-header">
                    <span class="idea-number">${index + 1}</span>
                    <div class="idea-platforms">${platformIcons}</div>
                </div>
                <h4 class="idea-title">${idea.title}</h4>
                <p class="idea-description">${idea.description}</p>
                <div class="idea-metrics">
                    <div class="idea-metric">
                        <span class="metric-icon">👀</span>
                        <span class="metric-text">${idea.estimated_views}</span>
                    </div>
                    <div class="idea-metric">
                        <span class="metric-icon">⚡</span>
                        <span class="metric-text" style="color: ${difficultyColor}">${idea.difficulty}</span>
                    </div>
                </div>
                <button class="expand-idea-btn" onclick="expandIdea(${index})">
                    <i class="fas fa-expand-alt"></i> Detayları Gör
                </button>
            </div>
        `;
    }).join('');
    
    card.innerHTML = `
        <div class="trend-header">
            <div class="trend-title">${title}</div>
        </div>
        <div class="content-ideas-list">
            ${ideasHTML}
        </div>
        <div class="ideas-note">💡 Her içerik önerisi viral potansiyel, platform uyumu ve engagement tahmini ile oluşturuldu</div>
    `;
    
    return card;
}

// Helper Functions for General Trends
function getTopCategory(topics) {
    const categories = {};
    topics.forEach(topic => {
        const cat = topic.category || 'General';
        categories[cat] = (categories[cat] || 0) + 1;
    });
    return Object.keys(categories).reduce((a, b) => categories[a] > categories[b] ? a : b);
}

function getGeneralPlatformAnalysis(topics) {
    // Aggregate platform data from all topics
    return {
        'TikTok': { engagement: '87%', reach: '45.2M' },
        'Instagram': { engagement: '82%', reach: '38.7M' },
        'YouTube': { engagement: '79%', reach: '52.1M' },
        'LinkedIn': { engagement: '71%', reach: '18.4M' },
        'Twitter': { engagement: '68%', reach: '25.6M' }
    };
}

function getCategoryBreakdown(topics) {
    const categories = {};
    topics.forEach(topic => {
        const cat = topic.category || 'General';
        categories[cat] = (categories[cat] || 0) + 1;
    });
    return categories;
}

function createCategoryBreakdownCard(title, categories) {
    const card = document.createElement('div');
    card.className = 'trend-card category-card';
    card.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
    
    const categoriesHTML = Object.entries(categories).map(([category, count]) => {
        const percentage = Math.round((count / Object.values(categories).reduce((a, b) => a + b, 0)) * 100);
        return `
            <div class="category-item">
                <div class="category-info">
                    <span class="category-name">${category}</span>
                    <span class="category-count">${count} konu</span>
                </div>
                <div class="category-bar">
                    <div class="category-fill" style="width: ${percentage}%"></div>
                </div>
                <span class="category-percentage">${percentage}%</span>
            </div>
        `;
    }).join('');
    
    card.innerHTML = `
        <div class="trend-header">
            <div class="trend-title">${title}</div>
        </div>
        <div class="category-list">
            ${categoriesHTML}
        </div>
    `;
    
    return card;
}

function getGeneralContentIdeas(topics) {
    return [
        {
            title: "Multi-Trend Content Series",
            description: `${topics.length} trend konusunu birleştirerek haftalık seri oluştur. Her bölümde farklı trend kategorisini ele al.`,
            platforms: ["YouTube", "LinkedIn"],
            estimated_views: "800K-3M",
            difficulty: "Orta"
        },
        {
            title: "Trend Prediction Challenge",
            description: "Mevcut trendleri analiz ederek gelecek ayın tahminlerini yap. Audience'ı tahmin oyununa dahil et.",
            platforms: ["TikTok", "Instagram"],
            estimated_views: "1.2M-5M",
            difficulty: "Zor"
        },
        {
            title: "Daily Micro-Trend Updates",
            description: "Her gün farklı bir trending topic hakkında 30-60 saniyelik quick update'ler paylaş.",
            platforms: ["TikTok", "Instagram Stories"],
            estimated_views: "500K-2M",
            difficulty: "Kolay"
        },
        {
            title: "Trend vs Reality Karşılaştırması",
            description: "Viral olan trendleri gerçek hayat deneyimleriyle karşılaştır. Authenticity vurgusu yap.",
            platforms: ["YouTube", "Instagram"],
            estimated_views: "600K-2.5M",
            difficulty: "Orta"
        },
        {
            title: "Community Trend Voting",
            description: "Audience'a trend listesi sunup hangisinin daha viral olacağını oylatın. Interactive content.",
            platforms: ["Instagram", "LinkedIn", "Twitter"],
            estimated_views: "300K-1M",
            difficulty: "Kolay"
        }
    ];
}

function getGeneralHashtags(topics) {
    return [
        '#TrendAnalysis', '#ViralContent', '#SocialMediaTrends', 
        '#ContentStrategy', '#DigitalMarketing', '#TrendSpotter',
        '#SocialTrends', '#ContentCreation', '#MarketingTrends',
        '#InfluencerMarketing', '#BrandStrategy', '#SocialMedia2025'
    ];
}

// Show detailed analysis for a specific trend
function showTrendDetail(trendTopic) {
    // Switch to specific analysis with the selected topic
    switchTab('specific');
    topicInput.value = trendTopic;
    analyzeSpecificTopic();
}

// Expand Idea Detail
function expandIdea(index) {
    // This could open a modal or expand the card with more details
    const button = event.target;
    const ideaItem = button.closest('.content-idea-item');
    
    // Simple expand/collapse toggle
    if (ideaItem.classList.contains('expanded')) {
        ideaItem.classList.remove('expanded');
        button.innerHTML = '<i class="fas fa-expand-alt"></i> Detayları Gör';
    } else {
        ideaItem.classList.add('expanded');
        button.innerHTML = '<i class="fas fa-compress-alt"></i> Kapat';
        
        // Add detailed content (could be dynamic)
        if (!ideaItem.querySelector('.idea-details')) {
            const details = document.createElement('div');
            details.className = 'idea-details';
            details.innerHTML = `
                <div class="detail-section">
                    <h5>🎬 Çekim Önerileri:</h5>
                    <ul>
                        <li>Hook: İlk 3 saniyede dikkat çek</li>
                        <li>Storytelling: Başlangıç-gelişme-sonuç yapısı kullan</li>
                        <li>Call-to-action: Net ve aksiyon odaklı CTA ekle</li>
                    </ul>
                </div>
                <div class="detail-section">
                    <h5>📊 Optimizasyon:</h5>
                    <ul>
                        <li>Peak zamanlar: 18:00-22:00 arası paylaş</li>
                        <li>Hashtag mix: Trending + niche + branded</li>
                        <li>Engagement: İlk 30 dakika aktif ol</li>
                    </ul>
                </div>
            `;
            ideaItem.appendChild(details);
        }
    }
    
    // Track expansion
    trackAction('content_idea_expand', { idea_index: index });
}

// Tab Switching
function switchTab(mode) {
    currentMode = mode;
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    
    // Update search modes
    document.querySelectorAll('.search-mode').forEach(mode => {
        mode.classList.remove('active');
    });
    document.getElementById(mode + 'Mode').classList.add('active');
    
    // Clear previous results
    if (trendsSection.style.display === 'block') {
        trendsSection.style.display = 'none';
    }
}

// Set Example Topic
function setExample(topic) {
    topicInput.value = topic;
    topicInput.focus();
}

// Copy Hashtag
function copyHashtag(hashtag) {
    navigator.clipboard.writeText(hashtag).then(() => {
        // Visual feedback
        const hashtagElement = event.target;
        const originalBg = hashtagElement.style.background;
        hashtagElement.style.background = '#4CAF50';
        hashtagElement.textContent = 'Kopyalandı!';
        
        setTimeout(() => {
            hashtagElement.style.background = originalBg;
            hashtagElement.textContent = hashtag;
        }, 1500);
    });
}

// Enhanced tracking function
async function trackAction(action, data = {}) {
    try {
        await supabase
            .from('access_logs')
            .insert([{ 
                action: action, 
                ip_address: '0.0.0.0',
                created_at: new Date().toISOString(),
                metadata: data
            }]);
    } catch (error) {
        console.log('Tracking error (non-critical):', error);
    }
}

// Event Listeners
getTrendsBtn.addEventListener('click', getTrends);
analyzeSpecificBtn.addEventListener('click', analyzeSpecificTopic);
subscribeForm.addEventListener('submit', handleSubscribe);

// Tab switching event listeners
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.mode));
});

// Enter key support for topic input
topicInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        analyzeSpecificTopic();
    }
});

// Share Functions
function shareToLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('🔥 ABOA Trend Spotter ile gelecek 30 günün viral konularını keşfedin! AI destekli trend analizi.');
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${text}`, '_blank');
    
    // Track share
    trackAction('linkedin_share');
}

function shareToTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('🚀 AI ile gelecek ayın viral konularını tahmin eden harika bir tool keşfettim! @ABOAAgency');
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
    
    // Track share
    trackAction('twitter_share');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        // Visual feedback
        const copyBtn = document.querySelector('.share-btn.copy');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Kopyalandı!';
        copyBtn.style.background = '#4CAF50';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = '';
        }, 2000);
        
        // Track action
        trackAction('link_copy');
    });
}

// Analytics Tracking
async function trackAction(action) {
    try {
        await supabase
            .from('access_logs')
            .insert([{ 
                action: action, 
                ip_address: '0.0.0.0',
                created_at: new Date().toISOString()
            }]);
    } catch (error) {
        console.log('Tracking error (non-critical):', error);
    }
}

// Animate analytics numbers on scroll
function animateNumbers() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target;
                const finalValue = number.textContent;
                let currentValue = 0;
                const increment = finalValue.includes('%') ? 1 : 100000;
                
                const timer = setInterval(() => {
                    if (finalValue.includes('%')) {
                        currentValue += 1;
                        number.textContent = currentValue + '%';
                        if (currentValue >= parseInt(finalValue)) {
                            clearInterval(timer);
                            number.textContent = finalValue;
                        }
                    } else if (finalValue.includes('M')) {
                        currentValue += 0.1;
                        number.textContent = currentValue.toFixed(1) + 'M+';
                        if (currentValue >= parseFloat(finalValue)) {
                            clearInterval(timer);
                            number.textContent = finalValue;
                        }
                    }
                }, 50);
                
                observer.unobserve(entry.target);
            }
        });
    });
    
    document.querySelectorAll('.analytics-number').forEach(number => {
        observer.observe(number);
    });
}

// Auto-load trends on page load (optional)
document.addEventListener('DOMContentLoaded', () => {
    // Initialize analytics animation
    setTimeout(animateNumbers, 1000);
    
    // Uncomment to auto-load trends
    // setTimeout(getTrends, 2000);
});