/* ==========================================================================
   SERENEMIND INTERACTIVE APPLICATION CODE
   Features: Router, Web Audio Synthesizer, Breathing Cycle, AI Coach, Timers, Quiz
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================
     1. GLOBAL NAVIGATION & MULTI-PAGE ROUTING
     ========================================== */
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const homeDropdown = document.getElementById('nav-home-dropdown');

  // Highlight active link based on current filename
  const currentPath = window.location.pathname;
  const filename = currentPath.substring(currentPath.lastIndexOf('/') + 1);
  const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const hrefPage = href.split('#')[0];
      if (filename === hrefPage || (filename === '' && hrefPage === 'home1.html') || (filename === 'index.html' && hrefPage === 'home1.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });

  // Activate parent Home dropdown if home1 or home2 is active
  const homeMenuLink = document.getElementById('home-menu-link');
  if (homeMenuLink && (filename.includes('home1') || filename.includes('home2') || filename === '' || filename === 'index.html')) {
    homeMenuLink.classList.add('active');
  }

  // Global navigation router function (fallback and legacy handler)
  window.navigateToView = (targetId) => {
    const pageId = targetId.replace('#', '').replace('view-', '');
    const validPages = ['home1', 'home2', 'about', 'services', 'blog', 'contact', 'login', 'register'];
    
    if (validPages.includes(pageId)) {
      window.location.href = pageId + '.html';
    } else {
      const element = document.getElementById(pageId) || document.getElementById('view-' + pageId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Section redirects
        if (pageId === 'breathe-space') {
          window.location.href = 'home1.html#breathe-space';
        } else if (pageId === 'audio-mixer-panel') {
          window.location.href = 'home2.html#audio-mixer-panel';
        } else if (pageId === 'challenge-panel') {
          window.location.href = 'home2.html#challenge-panel';
        } else if (pageId === 'meditation-timer-sec' || pageId === 'timer') {
          window.location.href = 'home2.html#meditation-timer-sec';
        } else {
          window.location.href = 'home1.html';
        }
      }
    }
  };

  // Setup click listeners for logos
  document.querySelectorAll('.logo-wrapper').forEach(logo => {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'home1.html';
    });
  });

  // Mobile menu expand toggle
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileMenuToggle.classList.toggle('active');
    });
  }

  // Toggle dropdown sub-menu on mobile when clicking "Home" link
  if (dropdownToggle && homeDropdown) {
    dropdownToggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        homeDropdown.classList.toggle('open');
      }
    });
  }


  /* ==========================================
     2. THEME SWITCHER (LIGHT/DARK)
     ========================================== */
  const themeToggles = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('serene-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('serene-theme', newTheme);
    });
  });


  /* ==========================================
     3. LTR/RTL DIRECTION SWITCHER
     ========================================== */
  const directionToggles = document.querySelectorAll('.direction-toggle-btn');
  const directionLabels = document.querySelectorAll('.direction-text-label');
  const savedDir = localStorage.getItem('serene-dir') || 'ltr';
  document.documentElement.setAttribute('dir', savedDir);
  directionLabels.forEach(lbl => {
    lbl.textContent = savedDir.toUpperCase();
  });

  directionToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir');
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      
      document.documentElement.setAttribute('dir', newDir);
      localStorage.setItem('serene-dir', newDir);
      directionLabels.forEach(lbl => {
        lbl.textContent = newDir.toUpperCase();
      });
    });
  });


  /* ==========================================
     4. INTERACTIVE MOOD CHECK-IN WIDGET
     ========================================== */
  const moodCards = document.querySelectorAll('.mood-card, .mood-pill-btn');
  const moodRecommendation = document.getElementById('mood-recommendation');
  const btnCloseRec = document.getElementById('btn-close-rec');
  const recMoodBadge = document.getElementById('rec-mood-badge');
  const recTitle = document.getElementById('rec-title');
  const recDescription = document.getElementById('rec-description');
  const btnStartRecBreathe = document.getElementById('btn-start-rec-breathe');

  if (moodCards.length > 0 && moodRecommendation) {
    const moodRecommendations = {
      anxious: {
        badge: "Anxious State Remedy",
        title: "5-Minute Box Breathing Journey",
        desc: "Calm your sympathetic fight-or-flight response instantly. Follow the expanding breathing companion circular bubble."
      },
      exhausted: {
        badge: "Recharging Energy Remedy",
        title: "Ambient Campfire Acoustic Meditation",
        desc: "Restore low stamina. Load the Soundscapes Mixer inside Home 2, dial in cozy crackling logs, and take a 10-minute rest."
      },
      distracted: {
        badge: "Sharpening Attention Remedy",
        title: "Tibetan Singing Bowl Focus Session",
        desc: "Silence sensory overload. Use the Meditation Timer with Singing Bowls to anchor your consciousness on one sound."
      },
      sad: {
        badge: "Self-Compassion Remedy",
        title: "CBT Cognitive Reframing Reflection",
        desc: "Acknowledge heavy thoughts without judgment. We recommend writing down 3 small gratitudes in the Weekly Challenge tracker."
      },
      peaceful: {
        badge: "Preserving Calm Remedy",
        title: "Silent Introspective Flow Session",
        desc: "Maintain your mental clarity. Try a silent meditation countdown to solidify your mindful state."
      }
    };

    moodCards.forEach(card => {
      card.addEventListener('click', () => {
        moodCards.forEach(c => c.classList.remove('active', 'selected'));
        card.classList.add('active', 'selected');

        const moodVal = card.getAttribute('data-mood');
        const data = moodRecommendations[moodVal];
        
        if (data && recMoodBadge && recTitle && recDescription) {
          recMoodBadge.textContent = data.badge;
          recTitle.textContent = data.title;
          recDescription.textContent = data.desc;
          moodRecommendation.classList.remove('hide');
          moodRecommendation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    if (btnCloseRec) {
      btnCloseRec.addEventListener('click', () => {
        moodRecommendation.classList.add('hide');
        moodCards.forEach(c => c.classList.remove('active', 'selected'));
      });
    }

    if (btnStartRecBreathe) {
      btnStartRecBreathe.addEventListener('click', () => {
        const breatheSpace = document.getElementById('breathe-space');
        if (breatheSpace) {
          breatheSpace.scrollIntoView({ behavior: 'smooth' });
          startBreathingCompanion();
        } else {
          window.location.href = 'home1.html#breathe-space';
        }
      });
    }
  }


  /* ==========================================
     5. WEB AUDIO API SYNTHESIZER (SOUND MIXER)
     ========================================== */
  const btnToggleMasterMixer = document.getElementById('btn-toggle-master-mixer');
  if (btnToggleMasterMixer) {
    let audioCtx = null;
    let synthRainNode = null;
    let synthFireNode = null;
    let synthBowlNodes = [];
    let synthBowlLfo = null;
    let synthWavesNode = null;
    let synthWavesLfo = null;
    let whiteNoiseBuffer = null;
    let isMixerActive = false;

    function initAudioCtx() {
      if (audioCtx) return;
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      const bufferSize = audioCtx.sampleRate * 2;
      whiteNoiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const channelData = whiteNoiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        channelData[i] = Math.random() * 2 - 1;
      }
    }

    function startRainSynth() {
      const source = audioCtx.createBufferSource();
      source.buffer = whiteNoiseBuffer;
      source.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, audioCtx.currentTime);

      const gain = audioCtx.createGain();
      const slider = document.getElementById('slider-rain');
      const volume = slider ? slider.value / 100 : 0.7;
      gain.gain.setValueAtTime(volume * 0.15, audioCtx.currentTime);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      source.start(0);
      synthRainNode = { source, gain, filter };
    }

    function startWavesSynth() {
      const source = audioCtx.createBufferSource();
      source.buffer = whiteNoiseBuffer;
      source.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(350, audioCtx.currentTime);

      const lfo = audioCtx.createOscillator();
      lfo.frequency.setValueAtTime(0.08, audioCtx.currentTime);

      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(150, audioCtx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const gain = audioCtx.createGain();
      const slider = document.getElementById('slider-waves');
      const volume = slider ? slider.value / 100 : 0.4;
      gain.gain.setValueAtTime(volume * 0.25, audioCtx.currentTime);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      
      lfo.start(0);
      source.start(0);
      synthWavesNode = { source, gain, filter, lfo };
    }

    function startFireSynth() {
      const source = audioCtx.createBufferSource();
      source.buffer = whiteNoiseBuffer;
      source.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(150, audioCtx.currentTime);

      const gain = audioCtx.createGain();
      const slider = document.getElementById('slider-fire');
      const volume = slider ? slider.value / 100 : 0.3;
      gain.gain.setValueAtTime(volume * 0.2, audioCtx.currentTime);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      source.start(0);

      let fireInterval = setInterval(() => {
        if (!audioCtx || !isMixerActive) return;
        const sliderFire = document.getElementById('slider-fire');
        const fireVol = sliderFire ? sliderFire.value / 100 : 0.3;
        if (fireVol < 0.05) return;

        if (Math.random() > 0.4) {
          const osc = audioCtx.createOscillator();
          const crackleGain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(2000 + Math.random() * 2000, audioCtx.currentTime);
          crackleGain.gain.setValueAtTime(0, audioCtx.currentTime);
          crackleGain.gain.linearRampToValueAtTime(fireVol * 0.1, audioCtx.currentTime + 0.002);
          crackleGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.02);
          osc.connect(crackleGain);
          crackleGain.connect(audioCtx.destination);
          osc.start(0);
          osc.stop(audioCtx.currentTime + 0.03);
        }
      }, 120);

      synthFireNode = { source, gain, interval: fireInterval };
    }

    function startBowlSynth() {
      const slider = document.getElementById('slider-bell');
      const volume = slider ? slider.value / 100 : 0.2;
      
      const masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(volume * 0.12, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      const lfo = audioCtx.createOscillator();
      lfo.frequency.setValueAtTime(0.15, audioCtx.currentTime);
      
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      
      lfo.connect(lfoGain);
      lfoGain.connect(masterGain.gain);
      lfo.start(0);

      const frequencies = [220, 330, 440];
      synthBowlNodes = frequencies.map((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const nodeGain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 0.5, audioCtx.currentTime);
        nodeGain.gain.setValueAtTime(1 / (idx + 1), audioCtx.currentTime);
        osc.connect(nodeGain);
        nodeGain.connect(masterGain);
        osc.start(0);
        return { osc, gainNode: nodeGain };
      });

      synthBowlLfo = { lfo, masterGain };
    }

    function toggleMixerState() {
      initAudioCtx();
      const btn = document.getElementById('btn-toggle-master-mixer');
      const indicator = document.getElementById('mixer-playing-indicator');
      const indicatorLabel = indicator ? indicator.querySelector('.indicator-label') : null;

      if (!isMixerActive) {
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        isMixerActive = true;
        if (btn) btn.textContent = "Pause Ambient Mix";
        if (indicator) indicator.classList.add('active');
        if (indicatorLabel) indicatorLabel.textContent = "Mixer Active - Synthesizing locally";

        startRainSynth();
        startWavesSynth();
        startFireSynth();
        startBowlSynth();
      } else {
        isMixerActive = false;
        if (btn) btn.textContent = "Play Ambient Mix";
        if (indicator) indicator.classList.remove('active');
        if (indicatorLabel) indicatorLabel.textContent = "Mixer Idle - Click Play below";

        if (synthRainNode) {
          synthRainNode.source.stop();
          synthRainNode = null;
        }
        if (synthWavesNode) {
          synthWavesNode.source.stop();
          synthWavesNode.lfo.stop();
          synthWavesNode = null;
        }
        if (synthFireNode) {
          synthFireNode.source.stop();
          clearInterval(synthFireNode.interval);
          synthFireNode = null;
        }
        if (synthBowlNodes.length > 0) {
          synthBowlNodes.forEach(node => node.osc.stop());
          synthBowlNodes = [];
        }
        if (synthBowlLfo) {
          synthBowlLfo.lfo.stop();
          synthBowlLfo = null;
        }
      }
    }

    function updateChannelVolume(channel, percent) {
      const volume = percent / 100;
      if (!isMixerActive || !audioCtx) return;

      if (channel === 'rain' && synthRainNode) {
        synthRainNode.gain.gain.linearRampToValueAtTime(volume * 0.15, audioCtx.currentTime + 0.05);
      } else if (channel === 'fire' && synthFireNode) {
        synthFireNode.gain.gain.linearRampToValueAtTime(volume * 0.2, audioCtx.currentTime + 0.05);
      } else if (channel === 'bell' && synthBowlLfo) {
        synthBowlLfo.masterGain.gain.linearRampToValueAtTime(volume * 0.12, audioCtx.currentTime + 0.05);
      } else if (channel === 'waves' && synthWavesNode) {
        synthWavesNode.gain.gain.linearRampToValueAtTime(volume * 0.25, audioCtx.currentTime + 0.05);
      }
    }

    const channels = ['rain', 'fire', 'bell', 'waves'];
    channels.forEach(ch => {
      const slider = document.getElementById(`slider-${ch}`);
      const display = document.getElementById(`val-${ch}`);
      if (slider && display) {
        slider.addEventListener('input', () => {
          display.textContent = `${slider.value}%`;
          updateChannelVolume(ch, slider.value);
        });
      }
    });

    btnToggleMasterMixer.addEventListener('click', toggleMixerState);
  }


  /* ==========================================
     6. Guided Breathing Companion Timer
     ========================================== */
  const btnToggleBreathing = document.getElementById('btn-toggle-breathing');
  if (btnToggleBreathing) {
    let breatheInterval = null;
    let breatheCycleCount = 0;
    let isBreathingActive = false;
    let currentBreathePhase = 0; 
    let breathePhaseTimer = 4;
    let ambientRainAudioSource = null;
    let audioCtx = null;
    let whiteNoiseBuffer = null;

    function initBreathingAudio() {
      if (audioCtx) return;
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const bufferSize = audioCtx.sampleRate * 2;
      whiteNoiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const channelData = whiteNoiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        channelData[i] = Math.random() * 2 - 1;
      }
    }

    function runBreatheTick() {
      const textNode = document.getElementById('breathing-text');
      const timerSecNode = document.getElementById('breathing-timer-sec');
      
      breathePhaseTimer--;
      
      if (breathePhaseTimer <= 0) {
        currentBreathePhase = (currentBreathePhase + 1) % 4;
        breathePhaseTimer = 4;
        
        if (currentBreathePhase === 0) {
          breatheCycleCount++;
          const counter = document.getElementById('breathe-cycles-count');
          if (counter) counter.textContent = breatheCycleCount;
        }
      }

      if (timerSecNode) timerSecNode.textContent = `${breathePhaseTimer}s`;

      if (textNode) {
        if (currentBreathePhase === 0) { 
          textNode.textContent = "Inhale";
          const scale = 1.0 + ((4 - breathePhaseTimer) / 4) * 0.8;
          document.documentElement.style.setProperty('--breathe-scale', scale);
        } else if (currentBreathePhase === 1) { 
          textNode.textContent = "Hold";
          document.documentElement.style.setProperty('--breathe-scale', 1.8);
        } else if (currentBreathePhase === 2) { 
          textNode.textContent = "Exhale";
          const scale = 1.8 - ((4 - breathePhaseTimer) / 4) * 0.8;
          document.documentElement.style.setProperty('--breathe-scale', scale);
        } else if (currentBreathePhase === 3) { 
          textNode.textContent = "Hold";
          document.documentElement.style.setProperty('--breathe-scale', 1.0);
        }
      }
    }

    function startBreathingCompanion() {
      if (isBreathingActive) return;
      initBreathingAudio();

      const btn = document.getElementById('btn-toggle-breathing');
      isBreathingActive = true;
      if (btn) btn.textContent = "Pause Guided Session";
      
      const txt = document.getElementById('breathing-text');
      const tmr = document.getElementById('breathing-timer-sec');
      if (txt) txt.textContent = "Inhale";
      if (tmr) tmr.textContent = "4s";
      currentBreathePhase = 0;
      breathePhaseTimer = 4;

      breatheInterval = setInterval(runBreatheTick, 1000);

      const ambientChbox = document.getElementById('breathing-ambient-sound');
      if (ambientChbox && ambientChbox.checked && audioCtx) {
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        
        ambientRainAudioSource = audioCtx.createBufferSource();
        ambientRainAudioSource.buffer = whiteNoiseBuffer;
        ambientRainAudioSource.loop = true;

        const rainFilter = audioCtx.createBiquadFilter();
        rainFilter.type = 'lowpass';
        rainFilter.frequency.setValueAtTime(500, audioCtx.currentTime);

        const rainGain = audioCtx.createGain();
        rainGain.gain.setValueAtTime(0.04, audioCtx.currentTime);

        ambientRainAudioSource.connect(rainFilter);
        rainFilter.connect(rainGain);
        rainGain.connect(audioCtx.destination);
        ambientRainAudioSource.start(0);
      }
    }

    function stopBreathingCompanion() {
      if (!isBreathingActive) return;
      
      const btn = document.getElementById('btn-toggle-breathing');
      isBreathingActive = false;
      if (btn) btn.textContent = "Start Guided Session";
      
      clearInterval(breatheInterval);
      breatheInterval = null;
      document.documentElement.style.setProperty('--breathe-scale', 1.0);

      if (ambientRainAudioSource) {
        ambientRainAudioSource.stop();
        ambientRainAudioSource = null;
      }
    }

    btnToggleBreathing.addEventListener('click', () => {
      if (isBreathingActive) {
        stopBreathingCompanion();
      } else {
        startBreathingCompanion();
      }
    });
  }


  /* ==========================================
     7. Clarity Quote Generator
     ========================================== */
  const btnNextQuote = document.getElementById('btn-next-quote');
  if (btnNextQuote) {
    const quotes = [
      { text: "You don't have to control your thoughts. You just have to stop letting them control you.", author: "Dan Millman" },
      { text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh" },
      { text: "Quiet the mind and the soul will speak.", author: "Ma Jaya Sati Bhagavati" },
      { text: "Within you, there is a stillness and a sanctuary to which you can retreat at any time.", author: "Hermann Hesse" },
      { text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.", author: "Thich Nhat Hanh" },
      { text: "Anxiety is the dizziness of freedom.", author: "Søren Kierkegaard" },
      { text: "Calmness is the cradle of power.", author: "Josiah Gilbert Holland" }
    ];

    let currentQuoteIndex = 0;
    
    btnNextQuote.addEventListener('click', () => {
      currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
      const quote = quotes[currentQuoteIndex];
      
      const textNode = document.getElementById('daily-quote-text');
      const authorNode = document.getElementById('daily-quote-author');
      
      if (textNode && authorNode) {
        textNode.style.opacity = 0;
        authorNode.style.opacity = 0;
        
        setTimeout(() => {
          textNode.textContent = `"${quote.text}"`;
          authorNode.textContent = `— ${quote.author}`;
          textNode.style.opacity = 1;
          authorNode.style.opacity = 1;
        }, 250);
      }
    });
  }


  /* ==========================================
     8. 7-DAY CONSISTENCY CHALLENGE TRACKER
     ========================================== */
  const challengeCheckboxes = document.querySelectorAll('.challenge-checkbox');
  const progressBar = document.getElementById('challenge-progress-bar');
  const progressPercentText = document.getElementById('challenge-progress-percent');
  const btnResetChallenge = document.getElementById('btn-reset-challenge');

  if (challengeCheckboxes.length > 0 && progressBar) {
    function updateChallengeProgress() {
      const total = challengeCheckboxes.length;
      let checkedCount = 0;
      
      challengeCheckboxes.forEach(checkbox => {
        const parent = checkbox.closest('.challenge-item');
        if (checkbox.checked) {
          checkedCount++;
          if (parent) parent.classList.add('completed');
        } else {
          if (parent) parent.classList.remove('completed');
        }
      });

      const percent = Math.round((checkedCount / total) * 100);
      progressBar.style.width = `${percent}%`;
      if (progressPercentText) progressPercentText.textContent = `${percent}%`;

      const state = Array.from(challengeCheckboxes).map(c => c.checked);
      localStorage.setItem('serene-challenge-state', JSON.stringify(state));
    }

    const savedChallengeState = localStorage.getItem('serene-challenge-state');
    if (savedChallengeState) {
      const stateArray = JSON.parse(savedChallengeState);
      challengeCheckboxes.forEach((checkbox, idx) => {
        if (idx < stateArray.length) {
          checkbox.checked = stateArray[idx];
        }
      });
      updateChallengeProgress();
    }

    challengeCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', updateChallengeProgress);
    });

    if (btnResetChallenge) {
      btnResetChallenge.addEventListener('click', () => {
        challengeCheckboxes.forEach(c => c.checked = false);
        updateChallengeProgress();
      });
    }
  }


  /* ==========================================
     9. AI MINDFULNESS COACH CHAT SIMULATOR
     ========================================== */
  const chatContainer = document.getElementById('chat-messages-container');
  const btnClearChat = document.getElementById('btn-clear-chat');
  const chatPrompts = document.querySelectorAll('.chat-prompt-btn');
  
  if (chatContainer && btnClearChat) {
    const coachAnswers = {
      sleep: "Restlessness at night is typically caused by elevated cortisol. Prior to laying down, we recommend a 15-minute fade-out mix of Cozy Campfire and Forest Rain on Home 2's mixer. Avoid checking screens 1 hour before sleeping.",
      overwhelmed: "When workspaces feel chaotic, perform a quick 2-minute grounder. Look at 5 things around you, touch 4 physical textures, hear 3 sounds, smell 2 scents, and take 1 slow deep exhale.",
      breathing: "Correct deep breathing involves your diaphragm, not chest lifting. Inhale slow through your nose for 4 seconds, expand your lower stomach, hold for 4 seconds, then release through parted lips for 4 seconds."
    };

    function addChatMessage(text, isOutgoing = false) {
      const bubble = document.createElement('div');
      bubble.className = `message ${isOutgoing ? 'outgoing' : 'incoming'}`;
      bubble.innerHTML = `<p>${text}</p>`;
      chatContainer.appendChild(bubble);
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    chatPrompts.forEach(btn => {
      btn.addEventListener('click', () => {
        const query = btn.getAttribute('data-val') || btn.getAttribute('data-query');
        const questionText = btn.textContent;

        addChatMessage(questionText, true);

        btn.style.opacity = 0.5;
        btn.style.pointerEvents = 'none';

        const typingBubble = document.createElement('div');
        typingBubble.className = 'message incoming';
        typingBubble.innerHTML = '<p><em>Aura is writing...</em></p>';
        chatContainer.appendChild(typingBubble);
        chatContainer.scrollTop = chatContainer.scrollHeight;

        setTimeout(() => {
          typingBubble.remove();
          const response = coachAnswers[query] || "I am here to guide your serenity. Try another wellness query.";
          addChatMessage(response, false);
          btn.style.opacity = 1;
          btn.style.pointerEvents = 'auto';
        }, 750);
      });
    });

    btnClearChat.addEventListener('click', () => {
      chatContainer.innerHTML = '';
      addChatMessage("Hello! I am Aura, your SereneMind digital coach. How is your mental space feeling today? You can select one of the queries below, or clear the chat history.", false);
    });
  }


  /* ==========================================
     10. SILENT MEDITATION CLOCK
     ========================================== */
  const btnToggleTimer = document.getElementById('btn-toggle-timer');
  if (btnToggleTimer) {
    let timerInterval = null;
    let timerDurationSecs = 300; 
    let timerRunning = false;
    let audioCtx = null;

    function initTimerAudio() {
      if (audioCtx) return;
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    function updateTimerDisplay() {
      const mins = Math.floor(timerDurationSecs / 60);
      const secs = timerDurationSecs % 60;
      
      const minEl = document.getElementById('timer-min');
      const secEl = document.getElementById('timer-sec');
      if (minEl) minEl.textContent = String(mins).padStart(2, '0');
      if (secEl) secEl.textContent = String(secs).padStart(2, '0');
      
      const activePreset = document.querySelector('.timer-preset-btn.active');
      const totalMins = activePreset ? parseInt(activePreset.getAttribute('data-mins')) : 5;
      const totalDuration = totalMins * 60;
      const elapsed = totalDuration - timerDurationSecs;
      const deg = (elapsed / totalDuration) * 360;
      
      const hand = document.getElementById('timer-hand');
      if (hand) hand.style.transform = `rotate(${deg}deg)`;
    }

    function playTibetanChime() {
      initTimerAudio();
      if (!audioCtx) return;

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const fundamental = audioCtx.createOscillator();
      const harmonic1 = audioCtx.createOscillator();
      const masterGain = audioCtx.createGain();

      fundamental.type = 'sine';
      fundamental.frequency.setValueAtTime(293.66, audioCtx.currentTime); 
      
      harmonic1.type = 'sine';
      harmonic1.frequency.setValueAtTime(440.00, audioCtx.currentTime); 

      masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 0.05); 
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 4.0); 

      fundamental.connect(masterGain);
      harmonic1.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      fundamental.start(0);
      harmonic1.start(0);
      
      fundamental.stop(audioCtx.currentTime + 4.2);
      harmonic1.stop(audioCtx.currentTime + 4.2);
    }

    function startTimer() {
      if (timerRunning) return;
      
      const btn = document.getElementById('btn-toggle-timer');
      timerRunning = true;
      if (btn) btn.textContent = "Pause Clock";

      timerInterval = setInterval(() => {
        timerDurationSecs--;
        updateTimerDisplay();
        
        if (timerDurationSecs <= 0) {
          clearInterval(timerInterval);
          timerRunning = false;
          if (btn) btn.textContent = "Start Timer";
          playTibetanChime();
          alert("Your meditation session is complete. Return to your flow with calm energy.");
          resetTimer();
        }
      }, 1000);
    }

    function pauseTimer() {
      if (!timerRunning) return;
      
      const btn = document.getElementById('btn-toggle-timer');
      timerRunning = false;
      if (btn) btn.textContent = "Start Timer";
      
      clearInterval(timerInterval);
      timerInterval = null;
    }

    function resetTimer() {
      pauseTimer();
      const activePreset = document.querySelector('.timer-preset-btn.active');
      const mins = activePreset ? parseInt(activePreset.getAttribute('data-mins')) : 5;
      timerDurationSecs = mins * 60;
      updateTimerDisplay();
    }

    document.querySelectorAll('.timer-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.timer-preset-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        resetTimer();
      });
    });

    btnToggleTimer.addEventListener('click', () => {
      if (timerRunning) {
        pauseTimer();
      } else {
        startTimer();
      }
    });

    const btnResetTimer = document.getElementById('btn-reset-timer');
    if (btnResetTimer) {
      btnResetTimer.addEventListener('click', resetTimer);
    }
  }


  /* ==========================================
     11. WELLNESS ASSESSMENT WIZARD
     ========================================== */
  const quizSteps = document.querySelectorAll('.quiz-step');
  const quizResultStep = document.getElementById('quiz-result-step');
  const btnRestartQuiz = document.getElementById('btn-restart-quiz');
  
  if (quizSteps.length > 0 && quizResultStep) {
    let quizAnswers = {
      goal: null,
      time: null,
      trigger: null
    };

    function showQuizStep(stepIdx) {
      quizSteps.forEach(step => step.classList.remove('active'));
      
      if (stepIdx === 'result') {
        quizResultStep.classList.add('active');
      } else {
        const stepEl = document.getElementById(`quiz-step-${stepIdx}`);
        if (stepEl) stepEl.classList.add('active');
      }
    }

    document.querySelectorAll('#quiz-step-1 .quiz-option-card').forEach(card => {
      card.addEventListener('click', () => {
        quizAnswers.goal = card.getAttribute('data-val');
        showQuizStep(2);
      });
    });

    document.querySelectorAll('#quiz-step-2 .quiz-option-card').forEach(card => {
      card.addEventListener('click', () => {
        quizAnswers.time = card.getAttribute('data-val');
        showQuizStep(3);
      });
    });

    document.querySelectorAll('#quiz-step-3 .quiz-option-card').forEach(card => {
      card.addEventListener('click', () => {
        quizAnswers.trigger = card.getAttribute('data-val');
        generateQuizPlan();
        showQuizStep('result');
      });
    });

    document.querySelectorAll('.quiz-back-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const prevStep = btn.getAttribute('data-prev');
        showQuizStep(prevStep);
      });
    });

    function generateQuizPlan() {
      let title = "Serene Balance Plan";
      let desc = "We recommend starting your morning with a 5-min Box Breathing session, utilizing Focus Ambient Soundscapes at your desk, and logging your anxiety before bed.";
      
      if (quizAnswers.goal === 'sleep') {
        title = "Deep Restorative Sleep Strategy";
        desc = "Focus on calming the central nervous system at night. Use the Soundscapes Audio Mixer (Campfire + Rain mix) 30 minutes before bed, complete the 'digital detox' challenge, and try a 5-minute wind-down meditation clock session.";
      } else if (quizAnswers.goal === 'anxiety') {
        title = "Anxiety Containment & Release Path";
        desc = "Anchor your mind during stressful loops. Practice diaphragmatic breathing with the Breathing Companion visual ring twice daily. When overwhelm hits, use the '5-4-3-2-1 Grounder' technique via the Aura Chat Assistant.";
      } else if (quizAnswers.goal === 'focus') {
        title = "Flow State Productivity Strategy";
        desc = "Maximize attention spans. Run the Tibetan Singing Bowls ambient mix at a low volume during work. Set the Meditation Timer to 10 minutes at the start of your shift to lock in clarity, and execute the micro-break stretch prompts.";
      }

      const planTitle = document.getElementById('quiz-plan-title');
      const planDesc = document.getElementById('quiz-plan-desc');
      if (planTitle) planTitle.textContent = title;
      if (planDesc) planDesc.textContent = desc;
    }

    if (btnRestartQuiz) {
      btnRestartQuiz.addEventListener('click', () => {
        quizAnswers = { goal: null, time: null, trigger: null };
        showQuizStep(1);
      });
    }

    const footerQuizBtn = document.getElementById('footer-restart-quiz-btn');
    if (footerQuizBtn) {
      footerQuizBtn.addEventListener('click', () => {
        const quizSec = document.querySelector('.wellness-quiz-sec');
        if (quizSec) quizSec.scrollIntoView({ behavior: 'smooth' });
        quizAnswers = { goal: null, time: null, trigger: null };
        showQuizStep(1);
      });
    }
  }


  /* ==========================================
     12. SERVICES FAQ ACCORDION
     ========================================== */
  document.querySelectorAll('.faq-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const item = toggle.closest('.faq-item');
      if (item) {
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      }
    });
  });


  /* ==========================================
     13. SOUND BATH RESERVATION MODAL
     ========================================== */
  const bookingModal = document.getElementById('booking-modal');
  const btnOpenBooking = document.getElementById('btn-open-booking-modal');
  const btnCloseBooking = document.getElementById('btn-close-modal');

  if (btnOpenBooking && bookingModal) {
    btnOpenBooking.addEventListener('click', () => {
      bookingModal.classList.remove('hide');
    });
  }

  if (btnCloseBooking && bookingModal) {
    btnCloseBooking.addEventListener('click', () => {
      bookingModal.classList.add('hide');
    });
  }

  window.addEventListener('click', (e) => {
    if (bookingModal && e.target === bookingModal) {
      bookingModal.classList.add('hide');
    }
  });


  /* ==========================================
     14. INTERACTIVE LEAFLET MAP
     ========================================== */
  let mapInstance = null;
  const mapCenter = [55.6984, 12.5581]; 
  
  function initLeafletMap() {
    const mapContainer = document.getElementById('contact-map');
    if (!mapContainer || typeof L === 'undefined') return;
    
    mapInstance = L.map('contact-map', {
      center: mapCenter,
      zoom: 15,
      scrollWheelZoom: false
    });
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapInstance);
    
    const popupContent = `
      <div style="font-family: var(--font-primary); font-size: 0.9rem; line-height: 1.4;">
        <strong style="color: var(--accent-primary);">SereneMind Mindfulness Lab</strong><br>
        Nørrebrogade 42, 2nd Floor<br>
        2200 København N, Denmark
      </div>
    `;
    
    const marker = L.marker(mapCenter).addTo(mapInstance);
    marker.bindPopup(popupContent).openPopup();
    
    window.studioMap = mapInstance;
  }
  
  window.resetStudioMap = () => {
    if (mapInstance) {
      mapInstance.setView(mapCenter, 15);
      mapInstance.eachLayer(layer => {
        if (layer instanceof L.Marker) {
          layer.openPopup();
        }
      });
    }
  };

  initLeafletMap();

});
