import projectsData from '../content/projects.json';
import { playTapSound, playSuccessSound } from '../utils/audio';
import { iconSvg, getProjectAppIcon } from '../utils/icons';
import { highlightCodeWithLineNumbers } from '../utils/syntaxHighlight';

let projectModalReturnFocus: HTMLElement | null = null;
let activeProjectRawCode = '';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(element => !element.hasAttribute('hidden'));
}

export function renderProjectModal(): string {
  return `
    <div id="project-modal" class="project-modal-overlay" aria-hidden="true" aria-labelledby="modal-title" role="dialog" aria-modal="true" inert>
      <div class="project-modal-card spotlight-card">
        <div class="spotlight-overlay"></div>
        
        <!-- Modal Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <div class="modal-icon-badge" id="modal-icon-badge" style="display:flex; align-items:center; justify-content:center; width:40px; height:40px; border-radius:11px; background:var(--bg-surface-subtle); border:1px solid var(--border-light);">
              ${iconSvg('sparkles', { size: 20, color: 'var(--accent-blue)' })}
            </div>
            <div>
              <h2 class="modal-title" id="modal-title">Project Name</h2>
              <span class="modal-category" id="modal-category">Category</span>
            </div>
          </div>
          <button class="modal-close-btn" id="modal-close-btn" title="Close Modal" aria-label="Close modal" style="display:flex; align-items:center; justify-content:center;">
            ${iconSvg('x', { size: 18 })}
          </button>
        </div>

        <!-- Modal Nav Tabs -->
        <div class="modal-tabs" role="tablist">
          <button class="modal-tab active" data-tab="overview" role="tab" aria-selected="true">Overview &amp; Specs</button>
          <button class="modal-tab" data-tab="architecture" role="tab" aria-selected="false">Clean Architecture Flow</button>
          <button class="modal-tab" data-tab="code" role="tab" aria-selected="false">Production Code</button>
        </div>

        <!-- Tab Content Pages -->
        <div class="modal-body">
          <!-- Overview Tab -->
          <div class="modal-tab-page active" id="tab-page-overview">
            <p class="modal-desc-full" id="modal-desc">Detailed description goes here...</p>
            
            <div class="modal-specs-grid">
              <div class="spec-box">
                <span class="spec-label">Target Platform</span>
                <span class="spec-value" id="modal-platform">Android &amp; iOS</span>
              </div>
              <div class="spec-box">
                <span class="spec-label">Primary Language</span>
                <span class="spec-value" id="modal-language">Kotlin 2.0</span>
              </div>
              <div class="spec-box">
                <span class="spec-label">UI Engine</span>
                <span class="spec-value" id="modal-uiframework">Jetpack Compose</span>
              </div>
              <div class="spec-box">
                <span class="spec-label">Architecture</span>
                <span class="spec-value" id="modal-arch">Clean Architecture + MVVM/MVI</span>
              </div>
            </div>

            <div class="modal-tags-container" id="modal-tags">
              <!-- Tags injected dynamically -->
            </div>
          </div>

          <!-- Architecture Tab -->
          <div class="modal-tab-page" id="tab-page-architecture">
            <div class="arch-flowchart-container">
              <div class="arch-layer presentation">
                <div class="layer-badge">PRESENTATION LAYER (Declarative UI &amp; State)</div>
                <div class="layer-nodes">
                  <div class="arch-node">Declarative UI (Compose / SwiftUI / Flutter)</div>
                  <div class="arch-arrow" style="display:flex; align-items:center; justify-content:center;">${iconSvg('arrow-right', { size: 16 })}</div>
                  <div class="arch-node">ViewModel / BLoC (StateFlow / MVI Intent)</div>
                </div>
              </div>
              <div class="arch-layer domain">
                <div class="layer-badge">DOMAIN LAYER (Pure Business Rules · Zero Framework Deps)</div>
                <div class="layer-nodes">
                  <div class="arch-node">UseCases / Interactors</div>
                  <div class="arch-arrow" style="display:flex; align-items:center; justify-content:center;">${iconSvg('arrow-right', { size: 16 })}</div>
                  <div class="arch-node">Domain Entities &amp; Repository Contracts</div>
                </div>
              </div>
              <div class="arch-layer data">
                <div class="layer-badge">DATA LAYER (Offline-First Persistence &amp; Remote API)</div>
                <div class="layer-nodes">
                  <div class="arch-node">Repository Implementation (Single Source of Truth)</div>
                  <div class="arch-arrow" style="display:flex; align-items:center; justify-content:center;">${iconSvg('arrow-right', { size: 16 })}</div>
                  <div class="arch-node">Room DB / Ktor / Retrofit / Firebase</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Code Tab -->
          <div class="modal-tab-page" id="tab-page-code">
            <div class="code-snippet-box">
              <div class="code-header">
                <div class="code-window-dots" aria-hidden="true">
                  <span class="win-dot red"></span>
                  <span class="win-dot amber"></span>
                  <span class="win-dot green"></span>
                  <span class="code-filename" id="modal-code-filename">MainViewModel.kt</span>
                </div>
                <button class="code-copy-btn" id="modal-code-copy">Copy Code</button>
              </div>
              <pre class="code-pre"><code class="code-content" id="modal-code-content">// Production code sample...</code></pre>
            </div>
          </div>
        </div>

        <!-- Modal Footer Actions -->
        <div class="modal-footer">
          <button class="modal-action-btn launch" id="modal-launch-emulator-btn">
            <span style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('smartphone', { size: 16 })} Run Live in Android 14 Lab</span>
          </button>
          <a href="#" target="_blank" rel="noopener" class="modal-action-btn github" id="modal-gh-link">
            <span style="display:inline-flex; align-items:center; gap:6px;">GitHub Repository ${iconSvg('external-link', { size: 14 })}</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

export function initProjectModalEvents(): void {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const tabs = document.querySelectorAll('.modal-tab');
  const pages = document.querySelectorAll('.modal-tab-page');

  if (!modal) return;

  function closeModal() {
    modal?.classList.remove('visible');
    modal?.setAttribute('aria-hidden', 'true');
    modal?.setAttribute('inert', '');
    document.body.classList.remove('modal-open');
    projectModalReturnFocus?.focus();
    projectModalReturnFocus = null;
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('visible')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = getFocusableElements(modal);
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

  // Tab Switching
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      pages.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const targetPageId = `tab-page-${tab.getAttribute('data-tab')}`;
      const targetPage = document.getElementById(targetPageId);
      if (targetPage) targetPage.classList.add('active');

      playTapSound(600, 0.03);
    });
  });

  // Launch in emulator action
  document.getElementById('modal-launch-emulator-btn')?.addEventListener('click', () => {
    const currentAppId = modal.getAttribute('data-active-project');
    closeModal();

    const emulatorSec = document.getElementById('emulator');
    if (emulatorSec) {
      emulatorSec.scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => {
      const appIcon = document.querySelector(`.android-app-icon-item[data-app-id="${currentAppId}"], .lab-app-btn[data-lab-app="${currentAppId}"]`) as HTMLElement | null;
      if (appIcon) appIcon.click();
    }, 500);
  });

  // Copy code button
  document.getElementById('modal-code-copy')?.addEventListener('click', (e) => {
    navigator.clipboard.writeText(activeProjectRawCode);
    playSuccessSound();
    const btn = e.currentTarget as HTMLElement;
    btn.innerHTML = `${iconSvg('check', { size: 13, color: '#34D399' })} Copied!`;
    setTimeout(() => { btn.textContent = 'Copy Code'; }, 2000);
  });
}

export function openProjectModal(projectId: string): void {
  const modal = document.getElementById('project-modal');
  const project = projectsData.find(p => p.id === projectId);
  if (!modal || !project) return;

  projectModalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.setAttribute('data-active-project', projectId);
  modal.removeAttribute('inert');
  document.body.classList.add('modal-open');

  const iconBadge = document.getElementById('modal-icon-badge');
  if (iconBadge) {
    iconBadge.innerHTML = getProjectAppIcon(project.id, 22, project.accentColor);
  }

  (document.getElementById('modal-title') as HTMLElement).textContent = project.title;
  (document.getElementById('modal-category') as HTMLElement).textContent = project.category;
  (document.getElementById('modal-desc') as HTMLElement).textContent = project.description;
  (document.getElementById('modal-platform') as HTMLElement).textContent = project.tags.includes('iOS') ? 'iOS Native' : project.tags.includes('KMP') ? 'Android & iOS (KMP Shared)' : project.tags.includes('Flutter') ? 'Flutter Cross-Platform' : 'Android Native (Kotlin)';
  (document.getElementById('modal-language') as HTMLElement).textContent = project.tags[0];
  (document.getElementById('modal-uiframework') as HTMLElement).textContent = project.tags[1] || 'Declarative UI';
  (document.getElementById('modal-arch') as HTMLElement).textContent = project.tags.includes('MVI') ? 'MVI Clean Architecture' : project.tags.includes('MVP') ? 'MVP Architecture' : 'Clean Architecture + MVVM';

  const tagsContainer = document.getElementById('modal-tags');
  if (tagsContainer) {
    tagsContainer.innerHTML = project.tags.map(t => `<span class="modal-tag-pill">${t}</span>`).join('');
  }

  const ghLink = document.getElementById('modal-gh-link') as HTMLAnchorElement | null;
  if (ghLink) ghLink.href = project.github;

  const codeContent = document.getElementById('modal-code-content');
  const codeFilename = document.getElementById('modal-code-filename');

  if (codeContent && codeFilename) {
    let rawSnippet = '';
    if (project.id === 'newspulse') {
      codeFilename.textContent = 'NewsRepositoryImpl.kt (KMP Shared)';
      rawSnippet = `class NewsRepositoryImpl(
    private val httpClient: HttpClient,
    private val newsDao: NewsDao
) : NewsRepository {
    override fun getTopHeadlines(): Flow<Result<List<Article>>> = flow {
        emit(Result.Loading)
        val cached = newsDao.getAllArticles()
        if (cached.isNotEmpty()) emit(Result.Success(cached))
        
        try {
            val response: NewsResponse = httpClient.get("v2/top-headlines").body()
            newsDao.insertArticles(response.articles)
            emit(Result.Success(response.articles))
        } catch (e: Exception) {
            if (cached.isEmpty()) emit(Result.Error(e))
        }
    }.flowOn(Dispatchers.IO)
}`;
    } else if (project.id === 'tempsphere') {
      codeFilename.textContent = 'WeatherViewModel.kt';
      rawSnippet = `@HiltViewModel
class WeatherViewModel @Inject constructor(
    private val getWeatherUseCase: GetWeatherUseCase
) : ViewModel() {
    private val _uiState = MutableStateFlow<WeatherUiState>(WeatherUiState.Loading)
    val uiState: StateFlow<WeatherUiState> = _uiState.asStateFlow()

    fun fetchForecast(city: String) = viewModelScope.launch {
        getWeatherUseCase(city)
            .catch { _uiState.value = WeatherUiState.Error(it.message) }
            .collect { _uiState.value = WeatherUiState.Success(it) }
    }
}`;
    } else if (project.id === 'piatto') {
      codeFilename.textContent = 'MealDetailPresenter.java (MVP)';
      rawSnippet = `public class MealDetailPresenter implements MealContract.Presenter {
    private final MealRepository repository;
    private final MealContract.View view;
    private final CompositeDisposable disposables = new CompositeDisposable();

    public MealDetailPresenter(MealRepository repository, MealContract.View view) {
        this.repository = repository;
        this.view = view;
    }

    @Override
    public void getMealById(String id) {
        view.showLoading();
        disposables.add(repository.fetchMealDetails(id)
            .subscribeOn(Schedulers.io())
            .observeOn(AndroidSchedulers.mainThread())
            .subscribe(view::showMealDetails, view::showError)
        );
    }
}`;
    } else if (project.id === 'sportix') {
      codeFilename.textContent = 'LeaguePresenter.swift (MVP)';
      rawSnippet = `class LeaguePresenter: LeaguePresenterProtocol {
    weak var view: LeagueViewProtocol?
    private let networkService: NetworkServiceProtocol
    private let coreDataManager: CoreDataManager
    
    init(view: LeagueViewProtocol, networkService: NetworkServiceProtocol, coreDataManager: CoreDataManager) {
        self.view = view
        self.networkService = networkService
        self.coreDataManager = coreDataManager
    }
    
    func fetchLeagues(for sport: String) {
        view?.showLoadingIndicator()
        networkService.request(endpoint: .leagues(sport)) { [weak self] (result: Result<[League], Error>) in
            self?.view?.hideLoadingIndicator()
            switch result {
            case .success(let leagues):
                self?.view?.didFetchLeagues(leagues)
            case .failure(let error):
                self?.view?.didFailWithError(error.localizedDescription)
            }
        }
    }
}`;
    } else if (project.id === 'weatherlens') {
      codeFilename.textContent = 'WeatherViewModel.swift (SwiftUI)';
      rawSnippet = `import SwiftUI
import Combine

@MainActor
final class WeatherViewModel: ObservableObject {
    @Published private(set) var uiState: WeatherUiState = .idle
    private let repository: WeatherRepositoryProtocol
    
    init(repository: WeatherRepositoryProtocol = WeatherRepository()) {
        self.repository = repository
    }
    
    func searchCity(_ query: String) async {
        uiState = .loading
        do {
            let forecast = try await repository.getForecast(for: query)
            uiState = .success(forecast)
        } catch {
            uiState = .error(error.localizedDescription)
        }
    }
}`;
    } else if (project.id === 'summaquest') {
      codeFilename.textContent = 'summarizer_bloc.dart (Flutter AI)';
      rawSnippet = `class SummarizerBloc extends Bloc<SummarizerEvent, SummarizerState> {
  final AiRepository aiRepository;
  
  SummarizerBloc({required this.aiRepository}) : super(SummarizerInitial()) {
    on<GenerateSummaryEvent>((event, emit) async {
      emit(SummarizerGenerating(progress: 0.2));
      try {
        final result = await aiRepository.summarizeDocument(
          text: event.inputText,
          maxLength: event.targetLength
        );
        emit(SummarizerSuccess(summary: result));
      } catch (e) {
        emit(SummarizerFailure(error: e.toString()));
      }
    });
  }
}`;
    } else {
      codeFilename.textContent = 'CartCubit.dart (Flutter)';
      rawSnippet = `class CartCubit extends Cubit<CartState> {
  final CartRepository repository;
  CartCubit(this.repository) : super(const CartInitial());

  Future<void> addItem(Product item) async {
    final currentItems = state is CartLoaded ? (state as CartLoaded).items : <Product>[];
    emit(CartLoaded(items: [...currentItems, item], total: _calculateTotal([...currentItems, item])));
  }
}`;
    }

    activeProjectRawCode = rawSnippet;
    codeContent.innerHTML = highlightCodeWithLineNumbers(rawSnippet);
  }

  modal.classList.add('visible');
  modal.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => document.getElementById('modal-close-btn')?.focus());
  playTapSound(750, 0.05);
}
