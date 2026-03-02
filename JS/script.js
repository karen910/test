// ローディング画面
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('loading').classList.add('hide');
            }, 1500);
        });

function debounce(fn, wait) {
    let t;
    return function() {
        clearTimeout(t);
        t = setTimeout(fn, wait);
    };
}

function whenImagesReady(root, cb) {
    const imgs = Array.from(root.querySelectorAll('img'));
    if (imgs.length === 0) return cb();

    let remaining = imgs.length;
    const done = () => {
        remaining -= 1;
        if (remaining <= 0) cb();
    };

    imgs.forEach(img => {
        if (img.complete) return done();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
    });
}

function buildFlavorMarquee() {
    const slider = document.querySelector('.flavor-slider');
    const container = document.querySelector('.flavor-slide-container');
    if (!slider || !container) return;

    const original = Array.from(container.children);
    if (original.length === 0) return;

    // 既に「同一の2セット」構造なら、1セット分だけ抽出して再構築
    let base = original;
    if (original.length % 2 === 0) {
        const half = original.length / 2;
        const firstHalf = original.slice(0, half);
        const secondHalf = original.slice(half);
        const isDoubled = firstHalf.every((el, i) => el.innerHTML === secondHalf[i].innerHTML);
        if (isDoubled) base = firstHalf;
    }

    // 1セットを「画面幅+バッファ」まで伸ばす
    container.innerHTML = '';
    const desired = slider.clientWidth + 200;

    // DOMに入れながら scrollWidth を見て、十分な長さになるまで追加
    while (container.scrollWidth < desired) {
        base.forEach(el => container.appendChild(el.cloneNode(true)));
    }

    // ここが「1セット分」
    const oneSetWidth = container.scrollWidth;

    // 2セット化（シームレスのために同じものをもう1回）
    const oneSetNodes = Array.from(container.children);
    oneSetNodes.forEach(el => container.appendChild(el.cloneNode(true)));

    // CSS変数に「1セット分の距離」を渡す（px指定なので巻き戻りが発生しない）
    container.style.setProperty('--marquee-distance', oneSetWidth + 'px');

    // 速度（px/秒）から時間を決める（最低10秒）
    const pxPerSecond = 140;
    const duration = Math.max(10, oneSetWidth / pxPerSecond);
    container.style.setProperty('--marquee-duration', duration + 's');
}

// 初期化：画像の読み込み完了後に幅を計測して組み立てる
window.addEventListener('load', () => {
    const container = document.querySelector('.flavor-slide-container');
    if (!container) return;
    whenImagesReady(container, buildFlavorMarquee);
});

window.addEventListener('resize', debounce(buildFlavorMarquee, 200));

// フレーバーアコーディオン

        document.getElementById('flavorButton').addEventListener('click', function() {
            const grid = document.getElementById('flavorGrid');
            const button = this;
            const flavorSection = document.querySelector('.flavor-section');
            
            // FLAVORの文字を常に表示したままにするため、セクションの背景は変えない
            if (grid.classList.contains('show')) {
                grid.classList.remove('show');
                button.textContent = '＋フレーバーを見る';
            } else {
                grid.classList.add('show');
                button.textContent = 'CLOSE';
            }
        });

        // フレーバーアイテムクリック
        document.querySelectorAll('.flavor-item').forEach(function(item, index) {
            item.addEventListener('click', function() {
                const flavor = this.getAttribute('data-flavor') || ('flavor-' + String(index + 1).padStart(2, '0'));
                const modal = document.getElementById('flavorModal');
                const modalImage = document.getElementById('modalImage');
                const modalText = document.getElementById('modalText');
                
                // 対応するflavor-XX.jpg画像を表示（1.png → flavor-01.jpg, 2.png → flavor-02.jpg）
                const flavorNumber = String(index + 1).padStart(2, '0');
                modalImage.innerHTML = `<img src="images/flavor-${flavorNumber}.jpg" alt="フレーバー${index + 1}">`;
                
                // テキストは非表示（画像のみ表示）
                modalText.style.display = 'none';
                modal.classList.add('show');
                modal.style.display = 'block';
            });
        });

        // モーダルを閉じる
        document.querySelector('.close').addEventListener('click', function() {
            const modal = document.getElementById('flavorModal');
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        });

        window.addEventListener('click', function(event) {
            const modal = document.getElementById('flavorModal');
            if (event.target == modal) {
                modal.classList.remove('show');
                setTimeout(() => {
                    modal.style.display = 'none';
                }, 300);
            }
        });

        function getFlavorDescription(flavor) {
            const descriptions = {
                'strawberry': 'いちごの甘酸っぱい風味が特徴の人気フレーバーです。',
                'chocolate': '濃厚なチョコレートの味わいが楽しめる定番フレーバー。',
                'vanilla': 'シンプルながらも深い味わいのバニラフレーバー。',
                'mango': 'トロピカルなマンゴーの風味が爽やかなフレーバー。',
                'matcha': '日本の伝統的な抹茶の風味を楽しめるフレーバー。',
                'banana': 'バナナの甘い香りが特徴的なフレーバー。',
                'orange': 'オレンジの爽やかな酸味と甘さが魅力。',
                'grape': 'ぶどうの豊かな風味が楽しめるフレーバー。',
                'coconut': 'ココナッツのトロピカルな風味が特徴。',
                'honey': '蜂蜜の自然な甘さが優しいフレーバー。',
                'chestnut': '栗の風味が秋を感じさせるフレーバー。',
                'mint': 'スッキリとしたミントの香りが爽やかなフレーバー。',
                'cookie': 'クッキーの風味が楽しめる人気のフレーバー。',
                'pudding': 'プリンの甘い香りが特徴的なフレーバー。',
                'cupcake': 'カップケーキの甘い香りが楽しめるフレーバー。',
                'cake': 'ケーキの風味が楽しめる特別なフレーバー。',
                'caramel': 'キャラメルの甘い香りが魅力のフレーバー。',
                'butter': 'バターの豊かな風味が特徴的なフレーバー。',
                'sakura': '春限定の桜の風味を楽しめるフレーバー。',
                'peach': '桃の甘い香りが特徴的なフレーバー。',
                'cherry': 'さくらんぼの甘酸っぱい風味が魅力。',
                'peanut': 'ピーナッツの風味が楽しめるフレーバー。',
                'lemon': 'レモンの爽やかな酸味が特徴的なフレーバー。',
                'watermelon': 'スイカのさっぱりとした甘さが楽しめるフレーバー。',
                'pineapple': 'パイナップルのトロピカルな風味が特徴。',
                'apple': 'りんごの甘酸っぱい風味が楽しめるフレーバー。',
                'pear': '梨の優しい甘さが特徴的なフレーバー。',
                'blueberry': 'ブルーベリーの風味が楽しめるフレーバー。',
                'cheese': 'チーズの豊かな風味が特徴的なフレーバー。',
                'tiramisu': 'ティラミスの風味が楽しめる特別なフレーバー。',
                'rum': 'ラム酒の風味が大人の味わいのフレーバー。'
            };
            return descriptions[flavor] || '美味しいアイスクリームのフレーバーです。';
        }

        // メニューリンクのスムーズスクロール（固定ヘッダー分オフセット）
        document.querySelectorAll('a[href^="#"]').forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetSelector = this.getAttribute('href');
                const target = document.querySelector(targetSelector);
                const header = document.querySelector('.header');
                const headerH = header ? header.offsetHeight : 70;

                if (target) {
                    const y = target.getBoundingClientRect().top + window.pageYOffset - headerH - 10;
                    window.scrollTo({
                        top: Math.max(0, y),
                        behavior: 'smooth'
                    });
                }
            });
        });
// スクロールアニメーション
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.floating-girl');
            const speed = 0.5;
            
            if (parallax) {
                parallax.style.transform = `translateY(${scrolled * speed}px)`;
            }
        });

        // MENUスライダー機能
        class MenuSlider {
            constructor() {
                this.currentSlide = 0;
                this.totalSlides = 3;
                this.autoSlideInterval = null;
                this.autoSlideDelay = 4000; // 4秒ごとに自動切り替え
                
                this.init();
            }

            init() {
                this.bindEvents();
                this.bindMenuButtons();
                this.updateSlide();
                this.startAutoSlide();
            }

            bindEvents() {
                // 矢印ボタン
                document.getElementById('menuPrev').addEventListener('click', () => this.prevSlide());
                document.getElementById('menuNext').addEventListener('click', () => this.nextSlide());

                // インジケーター
                document.querySelectorAll('.menu-indicator').forEach((indicator, index) => {
                    indicator.addEventListener('click', () => this.goToSlide(index));
                });

                // マウスホバーで自動スライドを一時停止
                const sliderContainer = document.querySelector('.menu-slider-container');
                sliderContainer.addEventListener('mouseenter', () => this.stopAutoSlide());
                sliderContainer.addEventListener('mouseleave', () => this.startAutoSlide());

                // スワイプ対応（タッチデバイス）
                let startX = 0;
                let endX = 0;
                
                sliderContainer.addEventListener('touchstart', (e) => {
                    startX = e.touches[0].clientX;
                    this.stopAutoSlide();
                });

                sliderContainer.addEventListener('touchend', (e) => {
                    endX = e.changedTouches[0].clientX;
                    this.handleSwipe(startX, endX);
                    this.startAutoSlide();
                });
            }

            bindMenuButtons() {
                // メニューボタンにクリックイベントを追加
                document.querySelectorAll('.menu-button').forEach((button, index) => {
                    button.addEventListener('click', () => {
                        const menuNames = ['アイスクリーム', 'アイスクリームドリンク', 'アイスクリームケーキ'];
                        const menuName = menuNames[index];
                        
                        // ボタンクリック時の処理（例：詳細ページへ遷移、モーダル表示など）
                        console.log(`${menuName}がクリックされました`);
                        
                        // ここに実際の処理を追加できます
                        // 例: モーダルを表示、別ページへ遷移、詳細情報を表示など
                        this.showMenuDetail(index, menuName);
                    });
                });
            }

            showMenuDetail(index, menuName) {
                // メニュー詳細を表示する処理（例：アラート、モーダル、ページ遷移など）
                const messages = [
                    '31種類の豊富なフレーバーからお選びいただけます',
                    'アイスクリームとドリンクの素晴らしい組み合わせ',
                    '特別な日のお祝いにぴったりなアイスクリームケーキ'
                ];
                
                // alert(`${menuName}\n${messages[index]}`);
                
                // 実際の実装では、ここにモーダル表示やページ遷移の処理を追加できます
                // this.openModal(menuName, messages[index]);
            }

            prevSlide() {
                this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
                this.updateSlide();
            }

            nextSlide() {
                this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
                this.updateSlide();
            }

            goToSlide(index) {
                this.currentSlide = index;
                this.updateSlide();
            }

            updateSlide() {
                const slider = document.getElementById('menuSlider');
                const indicators = document.querySelectorAll('.menu-indicator');
                
                // スライド位置を更新
                slider.style.transform = `translateX(-${this.currentSlide * 100}%)`;
                
                // インジケーターを更新
                indicators.forEach((indicator, index) => {
                    indicator.classList.toggle('active', index === this.currentSlide);
                });
            }

            handleSwipe(startX, endX) {
                const swipeThreshold = 50;
                const diff = startX - endX;
                
                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        this.nextSlide();
                    } else {
                        this.prevSlide();
                    }
                }
            }

            startAutoSlide() {
                this.stopAutoSlide();
                this.autoSlideInterval = setInterval(() => {
                    this.nextSlide();
                }, this.autoSlideDelay);
            }

            stopAutoSlide() {
                if (this.autoSlideInterval) {
                    clearInterval(this.autoSlideInterval);
                    this.autoSlideInterval = null;
                }
            }
        }

        
        // 固定ヘッダー高さをCSS変数に反映（ヘッダーが固定でなくなったので、メインコンテナの調整は不要）
        function syncHeaderHeight() {
            const header = document.querySelector('.header');
            if (!header) return;
            
            // より正確な高さを取得（borderやpaddingを含む）
            const headerRect = header.getBoundingClientRect();
            const h = Math.round(headerRect.height) || 70;
            
            document.documentElement.style.setProperty('--header-height', h + 'px');
            
            // ヘッダーが固定でなくなったので、メインコンテナのパディング調整は不要
            const mainContainer = document.querySelector('.main-container');
            if (mainContainer) {
                mainContainer.style.paddingTop = '0';
                mainContainer.style.marginTop = '0';
            }
        }

        window.addEventListener('load', function() {
            syncHeaderHeight();
            // 初期表示時の調整（レイアウトが確定してから実行）
            setTimeout(function() {
                syncHeaderHeight();
            }, 100);
        });
        window.addEventListener('resize', syncHeaderHeight);

        // ページ読み込み後にMENUスライダーを初期化
        document.addEventListener('DOMContentLoaded', function() {
            syncHeaderHeight(); // ヘッダー高さを初期化
            new MenuSlider();
        });

        // ハンバーガーメニュー機能
        document.addEventListener('DOMContentLoaded', function() {
            const hamburgerMenu = document.querySelector('.hamburger-menu');
            if (hamburgerMenu) {
                hamburgerMenu.addEventListener('click', function() {
                    // PCサイズ（1025px以上）では機能を無効化
                    if (window.innerWidth >= 1025) {
                        return;
                    }
                    
                    this.classList.toggle('active');
                    const navMenu = this.nextElementSibling;
                    navMenu.classList.toggle('active');
                    
                    if (navMenu.classList.contains('active')) {
                        // メニューを順番に表示
                        const menuItems = navMenu.querySelectorAll('a');
                        menuItems.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('show');
                            }, 250 + (index * 150)); // メニューウィンドウのアニメーション後から開始
                        });
                    } else {
                        // メニューを非表示
                        const menuItems = navMenu.querySelectorAll('a');
                        menuItems.forEach(item => {
                            item.classList.remove('show');
                        });
                    }
                });
            }
        });

        // 元サイトへのリンク処理（SPメニュー/PC右メニュー共通）
        document.querySelectorAll('#originalSiteLink, #originalSiteLinkPc').forEach((el) => {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                window.open('https://www.31ice.co.jp/', '_blank');
            });
        });

        // ウィンドウサイズ変更時のハンバーガーメニュー制御
        function handleResize() {
            const hamburgerMenu = document.querySelector('.hamburger-menu');
            const navMenu = document.querySelector('.nav-menu');
            
            if (window.innerWidth >= 1025) {
                // PCサイズではメニューを閉じて非表示にする
                if (hamburgerMenu) {
                    hamburgerMenu.classList.remove('active');
                }
                if (navMenu) {
                    navMenu.classList.remove('active');
                    const menuItems = navMenu.querySelectorAll('a');
                    menuItems.forEach(item => {
                        item.classList.remove('show');
                    });
                }
            }
        }

        // 初期実行とリサイズイベントの設定
        handleResize();
        window.addEventListener('resize', handleResize);



(() => {
  const menu = document.querySelector('.pc-side-menu');
  const footer = document.querySelector('footer');
  if (!menu || !footer) return;

  const mq = window.matchMedia('(min-width: 1025px)');
  const GAP = 16; // フッターとの隙間(px)

  const update = () => {
    if (!mq.matches) {
      menu.style.setProperty('--footer-shift', '0px');
      return;
    }

    // フッターの上端がビューポート内でどこにあるか
    const footerTop = footer.getBoundingClientRect().top;

    // メニューの高さ
    const menuRect = menu.getBoundingClientRect();
    const menuHeight = menuRect.height;


    const idealTop = (window.innerHeight - menuHeight) / 2;
    const idealBottom = idealTop + menuHeight;


    const overlap = (idealBottom + GAP) - footerTop;
    const shift = Math.max(0, overlap);

    menu.style.setProperty('--footer-shift', `${shift}px`);
  };


  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  mq.addEventListener?.('change', update);
})();
