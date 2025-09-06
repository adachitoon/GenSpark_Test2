// 診断システムのメインクラス
class DiagnosisSystem {
    constructor() {
        this.currentQuestion = 0;
        this.answers = [];
        this.totalScore = 0;
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setupInitialState();
    }
    
    bindEvents() {
        // スタートボタン
        document.getElementById('start-button').addEventListener('click', () => {
            this.startDiagnosis();
        });
        
        // 前の質問ボタン
        document.getElementById('prev-button').addEventListener('click', () => {
            this.previousQuestion();
        });
        
        // リスタートボタン
        document.getElementById('restart-button').addEventListener('click', () => {
            this.restart();
        });
    }
    
    setupInitialState() {
        // 初期状態では診断画面を非表示に
        this.showScreen('start-screen');
    }
    
    startDiagnosis() {
        this.currentQuestion = 0;
        this.answers = [];
        this.totalScore = 0;
        this.showScreen('diagnosis-screen');
        this.displayQuestion();
    }
    
    displayQuestion() {
        if (this.currentQuestion >= QUESTIONS.length) {
            this.calculateResult();
            return;
        }
        
        const question = QUESTIONS[this.currentQuestion];
        
        // 質問番号と進捗を更新
        document.getElementById('question-number').textContent = `Q${question.id}`;
        document.getElementById('question-text').textContent = question.text;
        document.getElementById('progress-text').textContent = `${this.currentQuestion + 1} / ${QUESTIONS.length}`;
        
        // 進捗バーを更新
        const progress = ((this.currentQuestion + 1) / QUESTIONS.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        
        // 選択肢を生成
        this.generateOptions(question.options);
        
        // 前の質問ボタンの表示/非表示
        const prevButton = document.getElementById('prev-button');
        if (this.currentQuestion > 0) {
            prevButton.style.display = 'block';
        } else {
            prevButton.style.display = 'none';
        }
    }
    
    generateOptions(options) {
        const container = document.getElementById('options-container');
        container.innerHTML = '';
        
        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <div class="option-content">
                    <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                    <div class="option-text">${option.text}</div>
                </div>
            `;
            
            // 既に選択されている場合は選択状態にする
            if (this.answers[this.currentQuestion] && 
                this.answers[this.currentQuestion].optionIndex === index) {
                optionElement.classList.add('selected');
            }
            
            optionElement.addEventListener('click', () => {
                this.selectOption(index, option.score);
            });
            
            container.appendChild(optionElement);
        });
    }
    
    selectOption(optionIndex, score) {
        if (this.isTransitioning) return;
        
        // 前の選択を削除
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // 新しい選択をマーク
        document.querySelectorAll('.option')[optionIndex].classList.add('selected');
        
        // 回答を保存
        this.answers[this.currentQuestion] = {
            optionIndex: optionIndex,
            score: score
        };
        
        // 少し遅延してから次の質問へ
        this.isTransitioning = true;
        setTimeout(() => {
            this.nextQuestion();
            this.isTransitioning = false;
        }, 500);
    }
    
    nextQuestion() {
        this.currentQuestion++;
        this.displayQuestion();
    }
    
    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayQuestion();
        }
    }
    
    calculateResult() {
        // 総得点を計算
        this.totalScore = this.answers.reduce((total, answer) => {
            return total + (answer ? answer.score : 0);
        }, 0);
        
        // ローディング画面を表示
        this.showLoadingScreen();
        
        // 3秒後に結果画面を表示
        setTimeout(() => {
            this.showResult();
        }, 3000);
    }
    
    showLoadingScreen() {
        this.showScreen('loading-screen');
        
        // ローディングバーのアニメーション
        const loadingBarFill = document.querySelector('.loading-bar-fill');
        setTimeout(() => {
            loadingBarFill.style.width = '100%';
        }, 100);
    }
    
    showResult() {
        const result = determineLevel(this.totalScore);
        
        // レベルバッジ
        const levelBadge = document.getElementById('level-badge');
        levelBadge.innerHTML = `
            <i class="fas ${result.icon}"></i>
            <span>${result.level}</span>
        `;
        levelBadge.style.backgroundColor = result.color;
        
        // 結果タイトルとキャッチコピー
        document.getElementById('result-title').textContent = result.title;
        document.getElementById('result-catchcopy').textContent = result.catchcopy;
        
        // 解説
        document.getElementById('result-explanation').textContent = result.explanation;
        
        // アドバイス
        const adviceContent = document.getElementById('advice-content');
        adviceContent.innerHTML = '';
        
        result.advice.forEach(advice => {
            const adviceItem = document.createElement('div');
            adviceItem.className = 'advice-item';
            adviceItem.innerHTML = `
                <h4><i class="fas fa-lightbulb"></i> ${advice.title}</h4>
                <p>${advice.content}</p>
            `;
            adviceContent.appendChild(adviceItem);
        });
        
        this.showScreen('result-screen');
        
        // 結果画面をトップまでスクロール
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    }
    
    showScreen(screenId) {
        // すべての画面を非表示に
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // 指定された画面を表示
        document.getElementById(screenId).classList.add('active');
    }
    
    restart() {
        // ローディングバーをリセット
        document.querySelector('.loading-bar-fill').style.width = '0%';
        
        this.showScreen('start-screen');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// システムを初期化
let diagnosisSystem;
document.addEventListener('DOMContentLoaded', () => {
    diagnosisSystem = new DiagnosisSystem();
});