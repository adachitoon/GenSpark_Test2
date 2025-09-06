// メインアプリケーションの初期化とユーティリティ関数

// アプリケーションの初期化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // スムーズスクロールの設定
    setupSmoothScroll();
    
    // CTAボタンのイベントリスナー設定
    setupCTAButtons();
    
    // アニメーション効果の設定
    setupAnimations();
    
    // パフォーマンス分析の初期化
    initializeAnalytics();
}

// スムーズスクロールの設定
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// CTAボタンのイベントリスナー設定
function setupCTAButtons() {
    // 個別相談予約ボタン
    const consultationButtons = document.querySelectorAll('.cta-button.primary');
    consultationButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            trackEvent('CTA', 'click', 'consultation');
            showConsultationModal();
        });
    });
    
    // 資料ダウンロードボタン
    const downloadButtons = document.querySelectorAll('.cta-button.secondary');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            trackEvent('CTA', 'click', 'download');
            showDownloadModal();
        });
    });
    
    // LINE登録ボタン
    const lineButtons = document.querySelectorAll('.cta-button.tertiary');
    lineButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            trackEvent('CTA', 'click', 'line');
            // 直接GoogleのURLに遷移
            window.open('https://www.google.com/', '_blank');
        });
    });
}

// アニメーション効果の設定
function setupAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // アニメーション対象要素を観察
    document.querySelectorAll('.result-content, .cta-section, .advice-item').forEach(el => {
        observer.observe(el);
    });
}

// 個別相談モーダルの表示
function showConsultationModal() {
    const modal = createModal('個別相談のご予約', `
        <div class="modal-content">
            <p>無料個別相談へのお申し込みありがとうございます。</p>
            <p>以下のフォームからお申し込みください：</p>
            <div class="modal-form">
                <input type="text" placeholder="お名前" class="form-input" id="consultation-name">
                <input type="email" placeholder="メールアドレス" class="form-input" id="consultation-email">
                <input type="tel" placeholder="電話番号" class="form-input" id="consultation-phone">
                <select class="form-input" id="consultation-time">
                    <option value="">希望時間帯を選択</option>
                    <option value="morning">午前中 (9:00-12:00)</option>
                    <option value="afternoon">午後 (13:00-17:00)</option>
                    <option value="evening">夕方 (18:00-21:00)</option>
                </select>
                <textarea placeholder="ご質問・ご要望があればお書きください" class="form-input" id="consultation-message"></textarea>
                <button class="form-submit-btn" onclick="submitConsultationForm()">予約を申し込む</button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// 資料ダウンロードモーダルの表示
function showDownloadModal() {
    const modal = createModal('投資初心者向けガイドブック', `
        <div class="modal-content">
            <p>投資初心者向けガイドブックをダウンロードいただけます。</p>
            <div class="download-info">
                <h4>📚 ガイドブックの内容</h4>
                <ul>
                    <li>投資の基本知識</li>
                    <li>NISAとiDeCoの活用法</li>
                    <li>リスク管理の方法</li>
                    <li>投資信託の選び方</li>
                    <li>資産配分の考え方</li>
                </ul>
            </div>
            <div class="modal-form">
                <input type="text" placeholder="お名前" class="form-input" id="download-name">
                <input type="email" placeholder="メールアドレス" class="form-input" id="download-email">
                <button class="form-submit-btn" onclick="submitDownloadForm()">ガイドブックをダウンロード</button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// LINE登録モーダルの表示
function showLineModal() {
    const modal = createModal('公式LINE登録', `
        <div class="modal-content">
            <div class="line-info">
                <h4>📱 公式LINEで学べること</h4>
                <ul>
                    <li>毎日のマーケット情報</li>
                    <li>投資の基礎知識（週3回配信）</li>
                    <li>個別質問への回答</li>
                    <li>限定セミナーの案内</li>
                    <li>お役立ち投資ツールの紹介</li>
                </ul>
            </div>
            <div class="qr-code-section">
                <p>以下のQRコードまたはボタンから友だち追加してください：</p>
                <div class="qr-placeholder">
                    <i class="fab fa-line" style="font-size: 48px; color: #00C300;"></i>
                    <p>QRコード</p>
                </div>
                <button class="line-add-btn" onclick="openLineAdd()">
                    <i class="fab fa-line"></i>
                    友だち追加
                </button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// モーダル作成のユーティリティ関数
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="closeModal(this)">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    // モーダル外クリックで閉じる
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal(modal.querySelector('.modal-close'));
        }
    });
    
    return modal;
}

// モーダルを閉じる
function closeModal(closeButton) {
    const modal = closeButton.closest('.modal-overlay');
    modal.remove();
}

// フォーム送信関数
function submitConsultationForm() {
    const name = document.getElementById('consultation-name').value;
    const email = document.getElementById('consultation-email').value;
    const phone = document.getElementById('consultation-phone').value;
    const time = document.getElementById('consultation-time').value;
    const message = document.getElementById('consultation-message').value;
    
    if (!name || !email || !phone || !time) {
        alert('必須項目をすべて入力してください。');
        return;
    }
    
    // フォームデータの処理（実際の実装では適切なAPIエンドポイントに送信）
    const formData = {name, email, phone, time, message};
    console.log('個別相談申し込み:', formData);
    
    trackEvent('Form', 'submit', 'consultation');
    alert('お申し込みありがとうございます。担当者よりご連絡いたします。');
    closeModal(document.querySelector('.modal-close'));
}

function submitDownloadForm() {
    const name = document.getElementById('download-name').value;
    const email = document.getElementById('download-email').value;
    
    if (!name || !email) {
        alert('お名前とメールアドレスを入力してください。');
        return;
    }
    
    // フォームデータの処理
    const formData = {name, email};
    console.log('ガイドブックダウンロード:', formData);
    
    trackEvent('Form', 'submit', 'download');
    alert('ガイドブックのダウンロードリンクをメールでお送りしました。');
    closeModal(document.querySelector('.modal-close'));
}

function openLineAdd() {
    // 指定されたURLに変更
    const lineUrl = 'https://www.google.com/';
    window.open(lineUrl, '_blank');
    trackEvent('External', 'click', 'line');
}

// パフォーマンス分析の初期化
function initializeAnalytics() {
    // ページ読み込み時間を記録
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        trackEvent('Performance', 'page_load', 'time', Math.round(loadTime));
    });
    
    // 診断完了率の追跡
    window.addEventListener('beforeunload', function() {
        if (diagnosisSystem && diagnosisSystem.currentQuestion > 0) {
            const completionRate = (diagnosisSystem.currentQuestion / QUESTIONS.length) * 100;
            trackEvent('Engagement', 'diagnosis_completion', 'rate', Math.round(completionRate));
        }
    });
}

// イベント追跡のユーティリティ関数
function trackEvent(category, action, label, value) {
    // Google Analytics 4 または他の分析ツールとの連携
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value
        });
    }
    
    // コンソールログ（開発用）
    console.log(`Analytics Event: ${category} - ${action} - ${label}`, value);
}

// ユーティリティ関数
function formatScore(score) {
    return `${score}点`;
}

function getScorePercentage(score, maxScore = 25) {
    return Math.round((score / maxScore) * 100);
}

// エラーハンドリング
window.addEventListener('error', function(e) {
    console.error('Application Error:', e.error);
    trackEvent('Error', 'javascript', e.error.message);
});

// パフォーマンス最適化
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}