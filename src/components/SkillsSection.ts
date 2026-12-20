// Skills Section — SVG Vector Badges + Interactive Code Snippet Inspector Modal
import { playTapSound, playSuccessSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';
import { highlightCodeWithLineNumbers } from '../utils/syntaxHighlight';

const skillSnippets: Record<string, { title: string; filename: string; code: string; desc: string }> = {
  'Kotlin': {
    title: 'Kotlin 2.0 Coroutines & StateFlow DSL',
    filename: 'RepositoryExt.kt',
    code: `// Expressive Kotlin Coroutine Flow Builder with Exponential Backoff
fun <T> flowWithRetry(
    retries: Int = 3,
    initialDelay: Long = 100L,
    block: suspend () -> T
): Flow<Result<T>> = flow {
    emit(Result.Loading)
    var currentTry = 0
    var delayTime = initialDelay
    while (currentTry < retries) {
        try {
            emit(Result.Success(block()))
            break
        } catch (e: Exception) {
            currentTry++
            if (currentTry >= retries) {
                emit(Result.Error(e))
            } else {
                delay(delayTime)
                delayTime *= 2
            }
        }
    }
}.flowOn(Dispatchers.IO)`,
    desc: 'Leverages Kotlin 2.0 Coroutines, StateFlow, custom DSLs, and functional stream operators for non-blocking asynchronous performance.'
  },
  'Jetpack Compose': {
    title: 'Jetpack Compose Declarative UI & Canvas',
    filename: 'WeatherMetricGauge.kt',
    code: `@Composable
fun WeatherMetricGauge(
    value: Float,
    maxValue: Float,
    modifier: Modifier = Modifier,
    accentColor: Color = MaterialTheme.colorScheme.primary
) {
    val animatedProgress by animateFloatAsState(
        targetValue = (value / maxValue).coerceIn(0f, 1f),
        animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy)
    )

    Canvas(modifier = modifier.size(140.dp)) {
        val sweepAngle = animatedProgress * 240f
        drawArc(
            color = accentColor.copy(alpha = 0.15f),
            startAngle = 150f,
            sweepAngle = 240f,
            useCenter = false,
            style = Stroke(width = 12.dp.toPx(), cap = StrokeCap.Round)
        )
        drawArc(
            brush = Brush.sweepGradient(listOf(accentColor, Color(0xFF22D3EE))),
            startAngle = 150f,
            sweepAngle = sweepAngle,
            useCenter = false,
            style = Stroke(width = 12.dp.toPx(), cap = StrokeCap.Round)
        )
    }
}`,
    desc: 'Modern Android declarative UI engineering with custom hardware-accelerated Canvas shaders, spring physics, and recomposition scoping.'
  },
  'KMP': {
    title: 'Kotlin Multiplatform Shared Engine & Ktor Networking',
    filename: 'shared/src/commonMain/kotlin/NewsRepositoryImpl.kt',
    code: `class NewsRepositoryImpl(
    private val httpClient: HttpClient,
    private val database: AppDatabase
) : NewsRepository {

    override fun observeHeadlines(category: String): Flow<List<Article>> = flow {
        // 1. Emit cached data from multiplatform Room / SQLDelight
        val cached = database.articleQueries.selectByCategory(category).executeAsList()
        if (cached.isNotEmpty()) emit(cached.map { it.toDomain() })

        // 2. Fetch fresh headlines from Ktor HTTP Client
        val response = httpClient.get("https://newsapi.org/v2/top-headlines") {
            parameter("category", category)
            header("Authorization", "Bearer \${BuildKonfig.NEWS_API_KEY}")
        }.body<NewsResponseDto>()

        // 3. Cache and emit updated domain models
        database.transaction {
            response.articles.forEach { database.articleQueries.insertArticle(it.toEntity()) }
        }
        emit(response.articles.map { it.toDomain() })
    }.flowOn(Dispatchers.Default)`,
    desc: '100% shared business logic, HTTP networking (Ktor), offline database persistence, and domain models across Native Android & iOS targets.'
  },
  'SwiftUI': {
    title: 'SwiftUI Native iOS Declarative Views & Combine',
    filename: 'WeatherDashboardView.swift',
    code: `import SwiftUI
import Combine

struct WeatherDashboardView: View {
    @StateObject private var viewModel: WeatherViewModel
    
    init(viewModel: WeatherViewModel = WeatherViewModel()) {
        _viewModel = StateObject(wrappedValue: viewModel)
    }

    var body: some View {
        NavigationStack {
            ZStack {
                BackgroundMeshGradient(condition: viewModel.currentCondition)
                    .ignoresSafeArea()
                
                VStack(spacing: 24) {
                    CityHeaderView(cityName: viewModel.cityName, temp: viewModel.temperature)
                    ForecastHourlyCarousel(items: viewModel.hourlyForecast)
                    WeeklyOutlookCard(days: viewModel.weeklyForecast)
                }
                .padding(.horizontal, 16)
            }
            .navigationTitle("Forecast")
            .navigationBarTitleDisplayMode(.inline)
            .task { await viewModel.fetchLatestForecast() }
        }
    }
}`,
    desc: 'Native iOS engineering with SwiftUI declarative layouts, async/await concurrency, and Apple Human Interface Guidelines compliance.'
  },
  'Flutter': {
    title: 'Flutter BLoC Pattern & Reactive Architecture',
    filename: 'lib/features/cart/cubit/cart_cubit.dart',
    code: `class CartCubit extends Cubit<CartState> {
  final CartRepository _cartRepository;

  CartCubit(this._cartRepository) : super(const CartInitial());

  Future<void> addItemToCart(CartItem item) async {
    emit(const CartLoading());
    try {
      final updatedList = await _cartRepository.addToCart(item);
      final grandTotal = updatedList.fold<double>(0, (sum, i) => sum + (i.price * i.qty));
      emit(CartSuccess(items: updatedList, grandTotal: grandTotal));
    } catch (e) {
      emit(CartError(message: e.toString()));
    }
  }

  void checkout() {
    if (state is CartSuccess) {
      emit(CartCheckoutPending());
      // Trigger Stripe / Payment gateway
    }
  }
}`,
    desc: 'Robust cross-platform state management with BLoC / Cubit streams, unit testing with bloc_test, and immutable state modeling.'
  },
  'Clean Architecture': {
    title: 'Clean Architecture Domain & Dependency Inversion',
    filename: 'domain/usecase/GetFilteredProductsUseCase.kt',
    code: `// Pure Kotlin Domain Use Case (0 UI or Framework Dependencies)
class GetFilteredProductsUseCase @Inject constructor(
    private val repository: ProductRepository,
    @IoDispatcher private val dispatcher: CoroutineDispatcher
) {
    suspend operator fun invoke(
        query: String,
        minPrice: Double = 0.0,
        maxPrice: Double = Double.MAX_VALUE
    ): Flow<Resource<List<Product>>> = flow {
        emit(Resource.Loading())
        repository.getAllProducts()
            .map { list ->
                list.filter { product ->
                    product.title.contains(query, ignoreCase = true) &&
                    product.price in minPrice..maxPrice
                }
            }
            .collect { filtered ->
                emit(Resource.Success(filtered))
            }
    }.catch { e ->
        emit(Resource.Error(e.localizedMessage ?: "Unexpected error"))
    }.flowOn(dispatcher)
}`,
    desc: 'Separation of concerns across Presentation, Domain (Entities, Use Cases, Repositories), and Data (Remote APIs, Local SQLite/Room).'
  },
  'Coroutines & Flow': {
    title: 'Asynchronous StateFlow & Lifecycle Scoping',
    filename: 'UserSessionViewModel.kt',
    code: `@HiltViewModel
class UserSessionViewModel @Inject constructor(
    private val authRepository: AuthRepository
) : ViewModel() {

    val sessionUiState: StateFlow<SessionUiState> = authRepository.userSessionFlow
        .map { user ->
            if (user != null) SessionUiState.Authenticated(user)
            else SessionUiState.Unauthenticated
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000L),
            initialValue = SessionUiState.Loading
        )
}`,
    desc: 'Cold Flow vs Hot StateFlow/SharedFlow handling with SharingStarted.WhileSubscribed to avoid background leaks when UI is hidden.'
  },
  'Room DB': {
    title: 'Android Room 2.6 Database & TypeConverters',
    filename: 'data/local/ArticleDao.kt',
    code: `@Dao
interface ArticleDao {
    @Query("SELECT * FROM articles WHERE category = :category ORDER BY publishedAt DESC")
    fun observeArticlesByCategory(category: String): Flow<List<ArticleEntity>>

    @Upsert
    suspend fun upsertAll(articles: List<ArticleEntity>)

    @Query("DELETE FROM articles WHERE category = :category")
    suspend fun clearCategory(category: String)

    @Transaction
    suspend fun refreshArticles(category: String, freshArticles: List<ArticleEntity>) {
        clearCategory(category)
        upsertAll(freshArticles)
    }
}`,
    desc: 'Type-safe local relational SQLite caching with Flow reactive observers, automated database migrations, and transaction wrappers.'
  },
  'Retrofit & Ktor': {
    title: 'Modern HTTP Networking & Serialization',
    filename: 'data/remote/WeatherApiClient.kt',
    code: `class WeatherApiClient @Inject constructor(
    private val httpClient: HttpClient
) {
    suspend fun getLiveForecast(lat: Double, lon: Double): Result<ForecastDto> {
        return try {
            val response = httpClient.get("https://api.openweathermap.org/data/2.5/forecast") {
                parameter("lat", lat)
                parameter("lon", lon)
                parameter("units", "metric")
                parameter("appid", BuildConfig.WEATHER_API_KEY)
            }.body<ForecastDto>()
            Result.success(response)
        } catch (e: ResponseException) {
            Result.failure(NetworkException("HTTP \${e.response.status}: \${e.message}"))
        }
    }
}`,
    desc: 'High-throughput async networking utilizing OkHttp connection pooling, Ktor multiplatform engine, and Kotlinx Serialization.'
  },
  'Hilt / DI': {
    title: 'Dagger-Hilt Dependency Injection & Scoping',
    filename: 'di/NetworkModule.kt',
    code: `@Module
@InstallIn(SingletonComponent::class)
object NetworkModule {

    @Provides
    @Singleton
    fun provideOkHttpClient(@ApplicationContext context: Context): OkHttpClient {
        return OkHttpClient.Builder()
            .addInterceptor(HttpLoggingInterceptor().apply { level = HttpLoggingInterceptor.Level.BODY })
            .addInterceptor(NetworkConnectivityInterceptor(context))
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(15, TimeUnit.SECONDS)
            .build()
    }
}`,
    desc: 'Compile-time dependency injection ensuring loose coupling, lifecycle-bound singletons, and effortless unit test mocking.'
  },
  'Firebase': {
    title: 'Firebase Auth & Cloud Firestore Realtime Sync',
    filename: 'data/remote/FirebaseService.kt',
    code: `class FirebaseService @Inject constructor(
    private val auth: FirebaseAuth,
    private val firestore: FirebaseFirestore
) {
    fun streamLiveOrders(userId: String): Flow<List<Order>> = callbackFlow {
        val listener = firestore.collection("users").document(userId)
            .collection("orders")
            .orderBy("timestamp", Query.Direction.DESCENDING)
            .addSnapshotListener { snapshot, error ->
                if (error != null) { close(error); return@addSnapshotListener }
                val orders = snapshot?.documents?.mapNotNull { it.toObject(Order::class.java) }.orEmpty()
                trySend(orders)
            }
        awaitClose { listener.remove() }
    }
}`,
    desc: 'Serverless backend integration featuring Firebase Auth (Google/Email), Cloud Firestore offline sync, and Cloud Messaging (FCM).'
  },
  'Swift': {
    title: 'Swift Protocol-Oriented Architecture',
    filename: 'SportixCore.swift',
    code: `protocol LeagueRepositoryProtocol: AnyObject {
    func fetchLeagues(sport: String) async throws -> [League]
}

final class LeagueRepository: LeagueRepositoryProtocol {
    private let networkService: NetworkServiceProtocol
    
    init(networkService: NetworkServiceProtocol = NetworkService.shared) {
        self.networkService = networkService
    }
    
    func fetchLeagues(sport: String) async throws -> [League] {
        let endpoint = APIEndpoint.leagues(sport: sport)
        return try await networkService.request(endpoint)
    }
}`,
    desc: 'Protocol-oriented Swift 5.10 architecture with value types, Result builders, and memory-safe ARC concurrency.'
  },
  'Java': {
    title: 'Java Enterprise Android & RxJava Streams',
    filename: 'PiattoDataManager.java',
    code: `public class PiattoDataManager {
    private final RecipeDao recipeDao;
    private final RecipeApiService apiService;

    @Inject
    public PiattoDataManager(RecipeDao recipeDao, RecipeApiService apiService) {
        this.recipeDao = recipeDao;
        this.apiService = apiService;
    }

    public Observable<List<Meal>> getMealsByCategory(String category) {
        return recipeDao.getMealsByCategory(category)
            .toObservable()
            .flatMap(localMeals -> {
                if (localMeals.isEmpty()) {
                    return apiService.fetchMeals(category)
                        .doOnNext(recipeDao::insertMeals);
                }
                return Observable.just(localMeals);
            })
            .subscribeOn(Schedulers.io())
            .observeOn(AndroidSchedulers.mainThread());
    }
}`,
    desc: 'Solid foundation in Java OOP, Design Patterns (Factory, Builder, Singleton), and RxJava2 threading operators.'
  },
  'Dart': {
    title: 'Dart 3 Sound Null Safety & Pattern Matching',
    filename: 'order_status.dart',
    code: `sealed class DeliveryStatus {}

class OrderPlaced extends DeliveryStatus { final DateTime at; OrderPlaced(this.at); }
class OrderInTransit extends DeliveryStatus { final LatLng coordinates; OrderInTransit(this.coordinates); }
class OrderDelivered extends DeliveryStatus { final String recipient; OrderDelivered(this.recipient); }

String getStatusBadge(DeliveryStatus status) => switch (status) {
  OrderPlaced(at: final time) => 'Placed at \${time.hour}:\${time.minute}',
  OrderInTransit(coordinates: final loc) => 'Live GPS: \${loc.lat}, \${loc.lng}',
  OrderDelivered(recipient: final name) => 'Delivered to \$name (Success)',
};`,
    desc: 'Modern Dart 3 language features: sealed classes, exhaustive pattern matching, and isolates for heavy computational workloads.'
  },
  'Python': {
    title: 'Python NLP & AI Summarization Pipeline',
    filename: 'summaquest_engine.py',
    code: `from transformers import pipeline
import torch

class SummaQuestEngine:
    def __init__(self, model_name: str = "facebook/bart-large-cnn"):
        self.device = 0 if torch.cuda.is_available() else -1
        self.summarizer = pipeline("summarization", model=model_name, device=self.device)

    def generate_summary(self, text: str, max_len: int = 150, min_len: int = 40) -> str:
        if len(text.split()) < 30:
            return text
        result = self.summarizer(text, max_length=max_len, min_length=min_len, do_sample=False)
        return result[0]['summary_text']`,
    desc: 'Python automation, HuggingFace transformers NLP integration, and RESTful microservices for AI mobile backend endpoints.'
  },
  'Docker': {
    title: 'Docker Containerization for Mobile CI/CD',
    filename: 'Dockerfile',
    code: `FROM openjdk:17-jdk-slim

ENV ANDROID_SDK_ROOT="/opt/android-sdk"
ENV PATH="\${PATH}:\${ANDROID_SDK_ROOT}/cmdline-tools/latest/bin:\${ANDROID_SDK_ROOT}/platform-tools"

RUN apt-get update && apt-get install -y curl unzip git \\
    && mkdir -p \${ANDROID_SDK_ROOT}/cmdline-tools \\
    && curl -s https://dl.google.com/android/repository/commandlinetools-linux-9477386_latest.zip -o cmdline.zip \\
    && unzip cmdline.zip -d \${ANDROID_SDK_ROOT}/cmdline-tools \\
    && mv \${ANDROID_SDK_ROOT}/cmdline-tools/cmdline-tools \${ANDROID_SDK_ROOT}/cmdline-tools/latest

WORKDIR /project
COPY . .
RUN ./gradlew assembleRelease --no-daemon`,
    desc: 'Reproducible Android SDK build containers for continuous integration and automated GitHub Actions delivery.'
  },
  'Git & CI/CD': {
    title: 'GitHub Actions Automated Android & KMP Pipeline',
    filename: '.github/workflows/android-ci.yml',
    code: `# Automated Android & KMP Verification Pipeline
class CiPipelineValidator {
    fun verifyBuildSteps(): List<String> = listOf(
        "./gradlew ktlintCheck detekt",
        "./gradlew testDebugUnitTest --continue",
        "./gradlew :shared:allTests",
        "./gradlew assembleRelease"
    )
}`,
    desc: 'Automated GitHub Actions workflows running Ktlint, Detekt static analysis, unit test suites, and signed APK/AAB artifact generation.'
  },
  'Unit Testing': {
    title: 'Coroutines, Turbine & MockK Unit Testing',
    filename: 'test/NewsViewModelTest.kt',
    code: `@OptIn(ExperimentalCoroutinesApi::class)
class NewsViewModelTest {
    private val repository: NewsRepository = mockk()
    private lateinit var viewModel: NewsViewModel

    @Test
    fun \`when observeHeadlines succeeds, uiState emits Content\`() = runTest {
        val sampleArticles = listOf(Article(id = "1", title = "Kotlin 2.0"))
        every { repository.observeHeadlines("tech") } returns flowOf(sampleArticles)

        viewModel = NewsViewModel(repository)

        viewModel.uiState.test {
            assertEquals(NewsUiState.Loading, awaitItem())
            assertEquals(NewsUiState.Content(sampleArticles), awaitItem())
        }
    }
}`,
    desc: 'Deterministic testing of Kotlin Coroutines, StateFlow emissions with CashApp Turbine, MockK, and JUnit5.'
  },
  'C#': {
    title: 'C# 13 / .NET 10 Async Hybrid Search Pipeline',
    filename: 'Services/HybridSearchEngine.cs',
    code: `public sealed class HybridSearchEngine(
    ILexicalIndex lexical,
    IVectorIndex vector,
    IEmbeddingClient ollama)
{
    public async Task<IReadOnlyList<SearchHit>> QueryAsync(
        string prompt, CancellationToken ct = default)
    {
        var embedding = await ollama.EmbedAsync(prompt, ct);
        var bm25 = lexical.Search(prompt, limit: 40);
        var dense = vector.Search(embedding, limit: 40);
        return ReciprocalRankFusion.Merge(bm25, dense, k: 60);
    }
}`,
    desc: 'Modern C# / .NET 10 engineering with primary constructors, async cancellation tokens, and offline RAG indexing pipelines.'
  },
  'C++': {
    title: 'C++ Systems, Data Structures & Game Loops',
    filename: 'src/EntityPool.hpp',
    code: `template <typename T>
class ObjectPool {
    std::vector<T> pool_;
    std::vector<std::size_t> freeList_;
public:
    explicit ObjectPool(std::size_t capacity) {
        pool_.resize(capacity);
        freeList_.reserve(capacity);
        for (std::size_t i = capacity; i-- > 0; )
            freeList_.push_back(i);
    }

    std::optional<std::size_t> acquire() {
        if (freeList_.empty()) return std::nullopt;
        auto id = freeList_.back();
        freeList_.pop_back();
        return id;
    }

    void release(std::size_t id) { freeList_.push_back(id); }
};`,
    desc: 'Algorithmic problem solving, memory-aware data structures, and real-time SFML/console software engineered in modern C++.'
  },
  'TypeScript / JS': {
    title: 'Type-Safe Interactive UI & State Utilities',
    filename: 'src/utils/filterState.ts',
    code: `export type DomainFilter = 'all' | 'systems' | 'ai' | 'android' | 'ios-flutter';

export function selectProjects<T extends { tags: string[]; category: string }>(
  items: readonly T[],
  filter: DomainFilter
): T[] {
  if (filter === 'all') return [...items];
  return items.filter(item =>
    item.category.toLowerCase().includes(filter) ||
    item.tags.some(tag => tag.toLowerCase().includes(filter))
  );
}`,
    desc: 'Strict TypeScript, Vite bundling, modular DOM architecture, and responsive web tooling.'
  },
  '.NET & WPF': {
    title: '.NET 10 WPF Desktop Architecture & Commands',
    filename: 'ViewModels/SearchViewModel.cs',
    code: `public sealed partial class SearchViewModel : ObservableObject
{
    [ObservableProperty] private string _query = string.Empty;
    [ObservableProperty] private bool _isSearching;

    [RelayCommand]
    private async Task RunSearchAsync(CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(Query)) return;
        IsSearching = true;
        try { await _engine.SearchAsync(Query, ct); }
        finally { IsSearching = false; }
    }
}`,
    desc: 'Air-gapped Windows desktop applications with WPF XAML, CommunityToolkit MVVM, SQLite storage, and local AI orchestration.'
  },
  'Unity 3D': {
    title: 'Unity 3D C# Combat & AI State Controller',
    filename: 'Scripts/EnemyBrain.cs',
    code: `public class EnemyBrain : MonoBehaviour
{
    [SerializeField] private float aggroRange = 14f;
    [SerializeField] private float attackRange = 2.4f;
    public EnemyState CurrentState { get; private set; } = EnemyState.Patrol;

    public void Evaluate(float distance)
    {
        CurrentState = distance <= attackRange ? EnemyState.Attack
                     : distance <= aggroRange  ? EnemyState.Chase
                     : EnemyState.Patrol;
    }
}`,
    desc: 'Third-person 3D gameplay architecture, character controllers, enemy state machines, cutscenes, and shader VFX in Unity.'
  },
  'Local LLMs / RAG': {
    title: 'Offline Ollama Embeddings & Hybrid Retrieval',
    filename: 'AI/LocalRagPipeline.cs',
    code: `public async Task<string> AnswerLocallyAsync(string question, CancellationToken ct)
{
    var chunks = await _searchEngine.SearchAsync(question, topK: 6, ct);
    var context = string.Join("\\n---\\n", chunks.Select(c => c.Snippet));
    var prompt = $"Answer strictly from context:\\n{context}\\nQ: {question}";
    return await _ollama.GenerateAsync(model: "qwen2.5", prompt, ct);
}`,
    desc: 'Privacy-first, air-gapped AI retrieval combining lexical BM25, dense vector embeddings, OCR ingestion, and local Ollama inference.'
  }
};

export function renderSkillsSection(): string {
  const categories = [
    {
      id: 'core',
      title: 'Programming Languages',
      badge: 'Languages',
      badgeColor: 'blue',
      skills: [
        {
          name: 'Kotlin',
          desc: 'Primary Android & KMP',
          color: '#7F52FF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M24 24H0V0h24L12 12l12 12z" fill="url(#kt-grad)"/><defs><linearGradient id="kt-grad" x1="24" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="#E4485D"/><stop offset=".4" stop-color="#C711E1"/><stop offset="1" stop-color="#7F52FF"/></linearGradient></defs></svg>`
        },
        {
          name: 'C#',
          desc: '.NET 10, WPF & Unity',
          color: '#68217A',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#68217A" fill-opacity="0.2" stroke="#9B4F96" stroke-width="1.8"/><text x="12" y="15.5" text-anchor="middle" fill="#C084FC" font-family="monospace" font-size="10" font-weight="800">C#</text></svg>`
        },
        {
          name: 'C++',
          desc: 'Systems, DSA & SFML',
          color: '#00599C',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.7"/><text x="12" y="15.2" text-anchor="middle" fill="#7DD3FC" font-family="monospace" font-size="8.2" font-weight="800">C++</text></svg>`
        },
        {
          name: 'Swift',
          desc: 'iOS Native Engineering',
          color: '#F05138',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#F05138"><path d="M20.9 14.8c-.3.4-.6.8-.9 1.2-1.9 2.5-4.6 4.1-7.8 4.7 4.1-2.4 5.9-6.4 4.5-10.2 0 0 1.2 2.6-1.5 5.8-2.6 3.1-6.1 4.5-9.8 4.7 4.5-3.3 6.6-7.8 4.9-12.7 0 0 2.2 3.8-2.2 8.7-2.6 2.9-5.7 4.7-7.7 5.2 0 0 5-1.9 8.2-6.5C11.9 11 13 4.9 8.7 1c4.9 3.5 8 9 6.2 14.5.8-.8 1.5-1.7 2.1-2.7 2.6 3.5 4.5 4.5 4.5 4.5-.2-.8-.4-1.7-.6-2.5z"/></svg>`
        },
        {
          name: 'Java',
          desc: 'OOP, Android SDK & RxJava',
          color: '#E51F24',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#E51F24"><path d="M7.8 19.3s-1.2.1-1.7.3c-.5.2-.6.4-.3.6 1 .5 3.7.6 6.3.6 2.2 0 4.9-.1 5.9-.6.4-.2.2-.4-.3-.6-.5-.2-1.7-.3-1.7-.3s1.5-.9 3.5-.7c2 .2 2.1.8 1.1 1.4-2.1 1.1-6.9 1.3-10.4 1.3-3.6 0-7.8-.3-9.5-1.4-.9-.6-.2-1.2 1.3-1.4 1.7-.2 3.5-.1 3.5-.1zm-1-3.6s-1.4.1-2 .3c-.6.2-.7.4-.4.6 1.1.5 4.2.7 7.2.7 2.5 0 5.6-.2 6.7-.7.5-.2.3-.4-.4-.6-.6-.2-2-.3-2-.3s1.7-.8 4-.6c2.3.2 2.4.8 1.2 1.5-2.4 1.2-7.8 1.4-11.8 1.4-4.1 0-8.9-.3-10.8-1.5-1-.7-.2-1.3 1.5-1.5 2-.2 4.1-.2 4.1-.2zM12 1.5c-2.3 2.9.8 4.6 1.7 6.4.7 1.5.3 2.8-.7 3.9 2-1.7 2.5-3.6 1.7-5.1-1-1.8-3.4-2.6-2.7-5.2zm-2.8 3.8C8 7 9.8 8.6 10.4 9.9c.7 1.4.2 2.6-.9 3.6 1.8-1.5 2.1-3.2 1.5-4.6-.9-1.6-2.9-2.3-1.8-3.6z"/></svg>`
        },
        {
          name: 'Dart',
          desc: 'Flutter 3 Engine',
          color: '#0175C2',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#0175C2"><path d="M4.1 12.8L12.8 4.1 21.5 12.8 12.8 21.5z" opacity=".2"/><path d="M12.8 4.1L4.1 12.8l2.9 2.9L15.7 7z" fill="#0175C2"/><path d="M12.8 4.1l8.7 8.7-2.9 2.9L9.9 7z" fill="#02569B"/><path d="M4.1 12.8l8.7 8.7 2.9-2.9L7 9.9z" fill="#29B6F6"/><path d="M21.5 12.8l-8.7 8.7-2.9-2.9L18.6 9.9z" fill="#01579B"/></svg>`
        },
        {
          name: 'Python',
          desc: 'AI, NLP & Scripting',
          color: '#3776AB',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24"><path d="M11.9 1.1c-5 0-4.7 2.2-4.7 2.2l.1 2.3h4.8v.7H4.4S1.1 5.9 1.1 11c0 5 2.9 4.8 2.9 4.8h1.7v-2.4c0-2.8 2.4-2.7 2.4-2.7h4.7c2.3 0 2.2-2.1 2.2-2.1V3.2s.3-2.1-3.1-2.1zm-2.6 1.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z" fill="#3776AB"/><path d="M12.1 22.9c5 0 4.7-2.2 4.7-2.2l-.1-2.3H11.9v-.7h7.7s3.3.4 3.3-4.7c0-5-2.9-4.8-2.9-4.8h-1.7v2.4c0 2.8-2.4 2.7-2.4 2.7H11.2c-2.3 0-2.2 2.1-2.2 2.1v4.4s-.3 2.1 3.1 2.1zm2.6-1.5c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" fill="#FFD43B"/></svg>`
        },
        {
          name: 'TypeScript / JS',
          desc: 'Web, Vite & Tooling',
          color: '#F7DF1E',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#F7DF1E"><rect width="24" height="24" rx="4" fill="#F7DF1E"/><path d="M7 17.5c.8.5 1.7.8 2.6.8 1.4 0 2.3-.7 2.3-2.1v-6.4h-2.1v6.4c0 .6-.4.9-.9.9-.4 0-.8-.1-1.1-.3l-.8.7zm7.5.3c1 .6 2.1.9 3.2.9 2.5 0 3.8-1.3 3.8-3.1 0-1.8-1.2-2.5-2.8-3.2-.9-.4-1.4-.7-1.4-1.3 0-.5.4-.9 1.3-.9.7 0 1.4.2 2 .5l.7-1.3c-.7-.4-1.6-.7-2.7-.7-2.3 0-3.5 1.3-3.5 2.9 0 1.6 1.1 2.4 2.7 3.1.9.4 1.5.7 1.5 1.4 0 .6-.5 1-1.6 1-.9 0-1.8-.3-2.5-.7l-.7 1.3z" fill="#000"/></svg>`
        }
      ]
    },
    {
      id: 'ui',
      title: 'Frameworks & Platforms',
      badge: 'Platforms',
      badgeColor: 'cyan',
      skills: [
        {
          name: 'Jetpack Compose',
          desc: 'Modern Declarative Android UI',
          color: '#4285F4',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5z" fill="#4285F4"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#34A853" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          name: 'KMP',
          desc: 'Kotlin Multiplatform Shared',
          color: '#7F52FF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#7F52FF" stroke-width="2"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5" stroke="#22D3EE" stroke-width="1.5"/><line x1="2.5" y1="12" x2="21.5" y2="12" stroke="#7F52FF" stroke-width="1.5"/></svg>`
        },
        {
          name: 'Flutter',
          desc: 'Cross-Platform UI & BLoC',
          color: '#02569B',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#02569B"><path d="M14.3 2.5L3.8 13l3.2 3.2L17.5 5.7z" fill="#42A5F5"/><path d="M14.3 21.5l-5.3-5.3 3.2-3.2 8.5 8.5z" fill="#01579B"/><path d="M9 16.2l3.2-3.2 3.2 3.2-3.2 3.2z" fill="#29B6F6"/></svg>`
        },
        {
          name: 'SwiftUI',
          desc: 'Declarative iOS Views',
          color: '#007AFF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#007AFF"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: '.NET & WPF',
          desc: 'Desktop Apps & Local AI',
          color: '#512BD4',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="15" rx="2.5" stroke="#8B5CF6" stroke-width="2"/><line x1="8" y1="21" x2="16" y2="21" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="18" x2="12" y2="21" stroke="#8B5CF6" stroke-width="2"/><circle cx="12" cy="10.5" r="2.2" fill="#A78BFA"/></svg>`
        },
        {
          name: 'Unity 3D',
          desc: 'C# Game & Interactive Systems',
          color: '#94A3B8',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#CBD5E1" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 12l8-4.5M12 12l-8-4.5M12 12v9" stroke="#94A3B8" stroke-width="1.6"/></svg>`
        }
      ]
    },
    {
      id: 'arch',
      title: 'Architecture, Data & AI',
      badge: 'Architecture',
      badgeColor: 'green',
      skills: [
        {
          name: 'Clean Architecture',
          desc: 'Domain / Data / Presentation',
          color: '#10B981',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#10B981" stroke-width="1.5"/><circle cx="12" cy="12" r="6" stroke="#38BDF8" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="#10B981"/></svg>`
        },
        {
          name: 'Coroutines & Flow',
          desc: 'Reactive Async Streams',
          color: '#7F52FF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 12c3-4 6-4 9 0s6 4 9 0M3 17c3-4 6-4 9 0s6 4 9 0M3 7c3-4 6-4 9 0s6 4 9 0" stroke="#7F52FF" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Room DB',
          desc: 'SQLite & Offline-First Data',
          color: '#3DDC84',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="5" rx="8" ry="3" fill="#3DDC84"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#3DDC84" stroke-width="2"/></svg>`
        },
        {
          name: 'Retrofit & Ktor',
          desc: 'REST, HTTP & API Design',
          color: '#48B5A9',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1v12z" stroke="#48B5A9" stroke-width="2"/><line x1="4" y1="22" x2="4" y2="15" stroke="#48B5A9" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Hilt / DI',
          desc: 'Dependency Injection',
          color: '#0F9D58',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="#0F9D58" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="#0F9D58" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Local LLMs / RAG',
          desc: 'Ollama, Hybrid & Vector Search',
          color: '#06B6D4',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#22D3EE" stroke-width="2"/><circle cx="5" cy="6" r="2" fill="#06B6D4"/><circle cx="19" cy="6" r="2" fill="#06B6D4"/><circle cx="5" cy="18" r="2" fill="#06B6D4"/><circle cx="19" cy="18" r="2" fill="#06B6D4"/><path d="M6.6 7.4L9.8 10M17.4 7.4L14.2 10M6.6 16.6L9.8 14M17.4 16.6L14.2 14" stroke="#22D3EE" stroke-width="1.6"/></svg>`
        },
        {
          name: 'Firebase',
          desc: 'Auth, Firestore & FCM',
          color: '#FFCA28',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4.5 18L10 3.5l3.5 6.5-9 8z" fill="#FFA000"/><path d="M19.5 18L15 8l-1.5 2 6 8z" fill="#FFCA28"/><path d="M12 21.5c-4.5 0-8-2.5-8-6.5l.5-1 9 5 5-5 .5 1c0 4-3.5 6.5-7 6.5z" fill="#FF8F00"/></svg>`
        }
      ]
    },
    {
      id: 'tools',
      title: 'Quality, Testing & DevOps',
      badge: 'Workflow',
      badgeColor: 'amber',
      skills: [
        {
          name: 'Unit Testing',
          desc: 'JUnit5, MockK & Turbine',
          color: '#10B981',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4" stroke="#10B981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Git & CI/CD',
          desc: 'GitHub Flow, Actions & Vercel',
          color: '#F97316',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="18" cy="18" r="3" stroke="#F97316" stroke-width="2"/><circle cx="6" cy="6" r="3" stroke="#F97316" stroke-width="2"/><path d="M13 6h3a2 2 0 012 2v7M6 9v12" stroke="#F97316" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Docker',
          desc: 'Containerized Build Envs',
          color: '#2496ED',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#2496ED"><path d="M13 8h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm6-3h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm14.5 6.5c-.4-.3-1.3-.4-2-.1-.1-.8-.5-1.5-1.1-2.1l-.8.6c.4.4.7.9.8 1.5-.5.2-1.3.5-1.8 1.1H1v2.5c0 4.7 3.8 8.5 8.5 8.5 5.5 0 10-3.5 10.9-8.5 1.1 0 2.1-.5 2.6-1.5l-.5-.5z"/></svg>`
        },
        {
          name: 'Figma',
          desc: 'Design Systems & Material 3',
          color: '#F24E1E',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24"><path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" fill="#0ACF83"/><path d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#A259FF"/><path d="M4 4c0-2.2 1.8-4 4-4h4v8H8C5.8 8 4 6.2 4 4z" fill="#F24E1E"/><path d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" fill="#FF7262"/><path d="M20 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z" fill="#1ABCFE"/></svg>`
        }
      ]
    }
  ];

  return `
    <section id="skills" class="section-wrapper container">
      <div class="section-header">
        <div class="section-header-top">
          <span class="pill-badge blue">
            ${iconSvg('wrench', { size: 13, className: 'badge-icon' })}
            TECHNICAL STACK
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Tech Stack &amp; Capabilities</h2>
        <p class="section-subtitle">Languages, frameworks, and architectural tools I use to engineer reliable software — click any skill to inspect a real code sample.</p>
      </div>

      <!-- Skills Grid -->
      <div class="skills-categorized-grid" id="skills-grid">
        ${categories.map(cat => `
          <div class="skill-category-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="category-card-header">
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="pill-badge ${cat.badgeColor}">${cat.badge}</span>
                <h3 class="category-card-title">${cat.title}</h3>
              </div>
              <span class="category-skill-count">${cat.skills.length} modules</span>
            </div>
            <div class="category-skills-list">
              ${cat.skills.map(s => `
                <div class="skill-item-row interactive-skill" style="--accent: ${s.color};" data-skill-name="${s.name}" role="button" tabindex="0" aria-label="Inspect ${s.name} Code Sample">
                  <div class="skill-item-icon">${s.svg}</div>
                  <div class="skill-item-text">
                    <div class="skill-item-name">${s.name}</div>
                    <div class="skill-item-desc">${s.desc}</div>
                  </div>
                  <span class="skill-inspect-arrow" style="display:inline-flex; align-items:center; gap:3px;">
                    <span>Code</span> ${iconSvg('code-2', { size: 12 })}
                  </span>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Skill Code Inspector Modal -->
      <div id="skill-inspector-modal" class="project-modal-overlay" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="skill-modal-title" inert>
        <div class="project-modal-card spotlight-card">
          <div class="spotlight-overlay"></div>
          <div class="modal-header">
            <div class="modal-title-group">
              <div class="modal-icon-badge" style="display:flex; align-items:center; justify-content:center; width:38px; height:38px; border-radius:10px; background:var(--accent-blue-light); border:1px solid color-mix(in srgb, var(--accent-blue) 35%, transparent);">
                ${iconSvg('code-2', { size: 19, color: 'var(--accent-blue)' })}
              </div>
              <div>
                <h2 class="modal-title" id="skill-modal-title">Skill Details</h2>
                <span class="modal-category" id="skill-modal-subtitle">Code Sample</span>
              </div>
            </div>
            <button class="modal-close-btn" id="skill-modal-close" aria-label="Close modal" style="display:flex; align-items:center; justify-content:center;">
              ${iconSvg('x', { size: 18 })}
            </button>
          </div>
          <div class="modal-body">
            <p id="skill-modal-desc" style="font-size:0.88rem; line-height:1.6; color:var(--text-secondary); margin-bottom:16px;"></p>
            <div class="code-snippet-box">
              <div class="code-header">
                <div class="code-window-dots" aria-hidden="true">
                  <span class="win-dot red"></span>
                  <span class="win-dot amber"></span>
                  <span class="win-dot green"></span>
                  <span class="code-filename" id="skill-modal-filename">Sample.kt</span>
                </div>
                <button class="code-copy-btn" id="skill-code-copy">Copy Snippet</button>
              </div>
              <pre class="code-pre"><code class="code-content" id="skill-modal-code"></code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initSkillsCloudCanvas(): void {
  const modal = document.getElementById('skill-inspector-modal');
  const closeBtn = document.getElementById('skill-modal-close');
  let returnFocus: HTMLElement | null = null;
  let currentRawCode = '';

  const getFocusable = () => modal
    ? Array.from(modal.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
    : [];

  function closeModal() {
    modal?.classList.remove('visible');
    modal?.setAttribute('aria-hidden', 'true');
    modal?.setAttribute('inert', '');
    document.body.classList.remove('modal-open');
    returnFocus?.focus();
    returnFocus = null;
  }

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.querySelectorAll<HTMLElement>('.interactive-skill').forEach(row => {
    const handleOpen = () => {
      const skillName = row.getAttribute('data-skill-name') || '';
      const snippet = skillSnippets[skillName] || {
        title: `${skillName} in Mobile Architecture`,
        filename: `${skillName.replace(/[^a-zA-Z]/g, '')}Sample.kt`,
        code: `// ${skillName} production integration in Hazem's architecture\nclass ${skillName.replace(/[^a-zA-Z]/g, '')}Manager @Inject constructor() {\n    fun initialize() = println("${skillName} ready!")\n}`,
        desc: `Production utilization of ${skillName} following Clean Architecture best practices.`
      };

      currentRawCode = snippet.code;

      const titleEl = document.getElementById('skill-modal-title');
      const subtitleEl = document.getElementById('skill-modal-subtitle');
      const descEl = document.getElementById('skill-modal-desc');
      const filenameEl = document.getElementById('skill-modal-filename');
      const codeEl = document.getElementById('skill-modal-code');

      if (titleEl) titleEl.textContent = snippet.title;
      if (subtitleEl) subtitleEl.textContent = skillName;
      if (descEl) descEl.textContent = snippet.desc;
      if (filenameEl) filenameEl.textContent = snippet.filename;
      if (codeEl) codeEl.innerHTML = highlightCodeWithLineNumbers(snippet.code);

      returnFocus = row;
      modal?.removeAttribute('inert');
      modal?.classList.add('visible');
      modal?.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      requestAnimationFrame(() => closeBtn?.focus());
      playTapSound(700, 0.04);
    };

    row.addEventListener('click', handleOpen);
    row.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    });
  });

  document.getElementById('skill-code-copy')?.addEventListener('click', (e) => {
    navigator.clipboard.writeText(currentRawCode);
    playSuccessSound();
    const btn = e.currentTarget as HTMLElement;
    btn.innerHTML = `${iconSvg('check', { size: 13, color: '#34D399' })} Copied!`;
    setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 2000);
  });

  window.addEventListener('keydown', (e) => {
    if (!modal?.classList.contains('visible')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}
