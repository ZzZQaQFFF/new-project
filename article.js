// 文章数据
var articles = {
    '1': {
        title: 'Exploring the Hidden Trails of the Pacific Coast',
        category: 'TRAVEL',
        date: 'August 22, 2023',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop',
        content: `
            <p>The Pacific Coast is home to some of the most breathtaking trails in the world. From rugged cliffs to serene beaches, each path offers a unique journey into nature's beauty.</p>
            
            <p>As you venture along these hidden trails, you'll discover secluded coves, ancient forests, and panoramic ocean views that will leave you in awe. The sound of crashing waves and the fresh sea breeze create an atmosphere of pure tranquility.</p>
            
            <h2>Planning Your Adventure</h2>
            <p>Before embarking on your journey, it's essential to prepare adequately. Research the trail conditions, check weather forecasts, and ensure you have proper gear. The Pacific Coast trails can be challenging, but the rewards are immeasurable.</p>
            
            <p>Remember to respect the natural environment. Leave no trace, stay on marked paths, and take only memories with you. These trails are treasures that should be preserved for future generations.</p>
            
            <h2>Best Times to Visit</h2>
            <p>Spring and early fall offer the most pleasant weather conditions. The trails are less crowded, and the scenery is at its most vibrant. Summer can be busy, but the long days allow for extended exploration.</p>
        `
    },
    '2': {
        title: 'A Guide to Minimalist Living',
        category: 'LIFESTYLE',
        date: 'July 14, 2023',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop',
        content: `
            <p>Minimalism is more than just a design aesthetic—it's a philosophy that can transform your life. By focusing on what truly matters, you can create space for joy, clarity, and purpose.</p>
            
            <p>The journey to minimalism begins with understanding what adds value to your life and what doesn't. It's about intentional choices, not deprivation. Every item, every commitment, every moment should serve a purpose.</p>
            
            <h2>Starting Your Minimalist Journey</h2>
            <p>Begin by decluttering one space at a time. Don't try to transform your entire life overnight. Start with a single drawer, then a room, then your entire home. The process is gradual and deeply personal.</p>
            
            <p>Ask yourself: Does this item bring me joy? Does it serve a purpose? If the answer is no, consider letting it go. The freedom that comes from owning less is liberating.</p>
            
            <h2>Living with Intention</h2>
            <p>Minimalism extends beyond physical possessions. It's about simplifying your schedule, your relationships, and your mental space. Focus on quality over quantity in all aspects of life.</p>
            
            <p>Create routines that support your values. Say no to commitments that don't align with your goals. Make time for what truly matters—connection, growth, and peace.</p>
        `
    },
    '3': {
        title: 'Unforgettable Summer Adventures',
        category: 'DIARY',
        date: 'June 8, 2023',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop',
        content: `
            <p>Summer is a season of endless possibilities. It's a time when the world feels alive, and every day holds the promise of adventure. This summer, I embarked on a journey that would change my perspective forever.</p>
            
            <p>From sunrise hikes to sunset beach walks, each moment was a reminder of life's simple pleasures. The warmth of the sun, the sound of laughter, the taste of fresh fruit—these are the memories that last a lifetime.</p>
            
            <h2>Embracing Spontaneity</h2>
            <p>Some of the best adventures happen when you least expect them. A wrong turn led to a hidden waterfall. A chance encounter introduced me to a local artist. These unplanned moments became the highlights of my summer.</p>
            
            <p>I learned that sometimes, the best plan is no plan at all. Letting go of rigid schedules opened up space for magic to happen. The universe has a way of guiding you when you're open to its signals.</p>
            
            <h2>Lessons Learned</h2>
            <p>This summer taught me the importance of being present. In a world of constant distractions, truly experiencing each moment is a gift. Put down your phone, look up, and see the beauty around you.</p>
            
            <p>Adventure doesn't require grand gestures. It's found in the everyday moments—a morning coffee on the porch, a walk through a new neighborhood, a conversation with a stranger. Life is an adventure when you choose to see it that way.</p>
        `
    },
    '4': {
        title: 'The Art of Road Trips: Tips for an Engaging Journey',
        category: 'TRAVEL',
        date: 'September 1, 2023',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop',
        content: `
            <p>There's something magical about hitting the open road. A road trip is more than just transportation—it's an experience, a journey of discovery, and a way to connect with the world around you.</p>
            
            <p>The best road trips aren't about the destination; they're about the moments in between. The roadside diners, the unexpected detours, the conversations that flow as miles pass by.</p>
            
            <h2>Planning Your Route</h2>
            <p>While spontaneity is key, a little planning goes a long way. Research interesting stops along your route, but leave room for serendipity. Some of the best discoveries happen when you follow a sign that says "Scenic Route Ahead."</p>
            
            <p>Pack essentials but travel light. Bring a good playlist, snacks, and an open mind. The journey is as important as the destination, so make it comfortable and enjoyable.</p>
            
            <h2>Making Memories</h2>
            <p>Document your journey, but don't let the camera become a barrier. Take photos, but also take time to simply be present. The memories you create will last long after the trip ends.</p>
            
            <p>Talk to locals, try regional foods, and embrace the unexpected. Road trips are about breaking routines and experiencing life from a different perspective. Let the journey transform you.</p>
        `
    },
    '5': {
        title: 'Capturing the Beauty of Everyday Life',
        category: 'PHOTOGRAPHY',
        date: 'August 5, 2023',
        image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=800&auto=format&fit=crop',
        content: `
            <p>Photography is the art of seeing. It's about finding beauty in the ordinary, capturing moments that might otherwise be forgotten, and telling stories through images.</p>
            
            <p>The best photographs aren't always of grand landscapes or special events. Sometimes, the most powerful images are of everyday moments—morning light through a window, a cup of coffee, a smile.</p>
            
            <h2>Seeing with New Eyes</h2>
            <p>To capture the beauty of everyday life, you need to slow down and observe. Notice the way light changes throughout the day. Pay attention to colors, textures, and patterns. The world is full of photographic opportunities if you're willing to look.</p>
            
            <p>Carry your camera (or phone) with you. The best shots often happen when you least expect them. Be ready to capture those fleeting moments that make life beautiful.</p>
            
            <h2>Technical Tips</h2>
            <p>While equipment matters, vision matters more. Learn the basics of composition, lighting, and exposure, but don't let technical perfection become a barrier to creativity.</p>
            
            <p>Practice daily. The more you photograph, the better you'll become at seeing. Every shot is a learning opportunity, whether it's a masterpiece or a lesson in what not to do.</p>
            
            <h2>Sharing Your Perspective</h2>
            <p>Your unique perspective is your greatest asset. Don't try to replicate others' work—find your own voice. The way you see the world is what makes your photography special.</p>
        `
    },
    '6': {
        title: 'A Year in Review: Reflecting on Life\'s Journey',
        category: 'DIARY',
        date: 'June 13, 2023',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
        content: `
            <p>As another year comes to a close, it's natural to reflect on the journey we've taken. The highs, the lows, the lessons learned, and the growth experienced—all of it shapes who we are becoming.</p>
            
            <p>Reflection isn't about dwelling on the past; it's about understanding our path and preparing for the future. Each experience, whether joyful or challenging, contributes to our story.</p>
            
            <h2>Celebrating Growth</h2>
            <p>Take time to acknowledge how far you've come. The challenges you've faced, the skills you've developed, the relationships you've nurtured—all of these are worth celebrating. Growth often happens gradually, but when you look back, the transformation is clear.</p>
            
            <p>Write down your achievements, both big and small. Keep a journal of moments that brought you joy. These records become treasures that remind you of your strength and resilience.</p>
            
            <h2>Learning from Challenges</h2>
            <p>Not every moment of the year was easy, and that's okay. Challenges are opportunities for growth, even when they don't feel like it at the time. What did you learn from the difficult moments? How did they make you stronger?</p>
            
            <p>Forgive yourself for mistakes. They're part of being human. What matters is what you do with the lessons learned. Every setback is a setup for a comeback.</p>
            
            <h2>Looking Forward</h2>
            <p>As you reflect on the past year, also look forward with intention. What do you want to carry into the next year? What do you want to leave behind? Set goals, but also remain open to the unexpected.</p>
            
            <p>Life is a journey, not a destination. Each year is a chapter in your story. Make it meaningful, make it yours, and remember to enjoy the ride.</p>
        `
    }
};

// 获取文章 ID
function getArticleId() {
    var params = new URLSearchParams(window.location.search);
    return params.get('id') || '1';
}

// 检测是否在 iframe 中
function isInIframe() {
    try {
        return window.self !== window.top;
    } catch (e) {
        return true;
    }
}

// 加载文章
function loadArticle() {
    var articleId = getArticleId();
    var article = articles[articleId];
    
    if (!article) {
        document.getElementById('articleContent').innerHTML = '<div class="error">文章未找到</div>';
        return;
    }
    
    // 更新页面标题
    document.title = article.title + ' · Simple Life Blog';
    
    // 生成文章 HTML
    var html = `
        <div class="article-hero" style="background-image: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('${article.image}')">
            <div class="article-hero__content">
                <p class="eyebrow">${article.category}</p>
                <h1 class="article-title">${article.title}</h1>
                <p class="article-meta">${article.date}</p>
            </div>
        </div>
        <div class="article-body">
            ${article.content}
        </div>
    `;
    
    document.getElementById('articleContent').innerHTML = html;
    
    // 更新返回链接
    var backLink = document.getElementById('backLink');
    if (isInIframe()) {
        // 在 iframe 中，使用 target="_parent" 让链接在飞书页面中打开
        backLink.setAttribute('target', '_parent');
    }
}

// 年份
document.getElementById('year').textContent = new Date().getFullYear();

// 页面加载时加载文章
document.addEventListener('DOMContentLoaded', loadArticle);

