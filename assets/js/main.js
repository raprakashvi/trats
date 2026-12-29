function setupVideoPlayer(video) {
    const wrap = el("video-wrap");
    const thumbBtn = el("video-thumb");
    const thumbImg = el("video-thumb-img");
    const iframe = el("video-embed");
  
    if (!video?.youtubeId && video?.src) {
      const player = document.createElement("video");
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";
      player.poster = video.poster;
      player.src = video.src;
      const track = document.createElement("track");
      Object.assign(track, {kind: "captions", label: "English", srclang: "en", src: video.captions});
      player.appendChild(track);
      wrap.replaceChildren(player);
      wrap.style.display = "block";
      return;
    }
    if (!video?.youtubeId) return;
  
    // Extract YouTube ID from URL or use as-is if already just an ID
    let id = video.youtubeId.trim();
    const urlMatch = id.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
    if (urlMatch) {
      id = urlMatch[1];
    }
    
    wrap.style.display = "block";
  
    thumbImg.src = video.poster || `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    const watchLink = makeButton({
      label: "Watch on YouTube ↗",
      href: `https://youtu.be/${id}`,
      style: "secondary"
    });
    wrap.appendChild(watchLink);

    thumbBtn.addEventListener("click", () => {
      thumbBtn.style.display = "none";
      iframe.style.display = "block";
  
      // Privacy-enhanced embed, autoplay on click
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    }, { once: true });
  }
  

async function loadPaper() {
    const res = await fetch("data/paper.json", { cache: "no-store" });
    return await res.json();
  }


  
  function el(id){ return document.getElementById(id); }
  function safeText(node, text) { node.textContent = text ?? ""; }
  
  function makeButton({label, href, style="primary"}) {
    const a = document.createElement("a");
    a.className = style === "secondary" ? "btn secondary" : "btn";
    a.href = href;
    if (!href.startsWith("#")) a.target = "_blank";
    a.rel = "noopener";
    a.textContent = label;
    return a;
  }
  
  function renderAuthorsPills(container, authors) {
    container.innerHTML = "";
    (authors || []).forEach(a => {
      const span = document.createElement("span");
      span.className = "author-pill";
      let nameHTML = a.name;
      if (a.coFirst) {
        nameHTML = `${a.name}<sup>*</sup>`;
        span.title = "* Equal contribution";
      } else if (a.coAdvisor) {
        nameHTML = `${a.name}<sup>†</sup>`;
        span.title = "† Equal advising";
      }
      
      // Make name clickable if link exists
      if (a.links && a.links.length > 0 && a.links[0]) {
        const link = document.createElement("a");
        link.href = a.links[0];
        link.target = "_blank";
        link.rel = "noopener";
        link.innerHTML = nameHTML;
        link.style.cssText = "color: inherit; text-decoration: none;";
        span.appendChild(link);
      } else {
        span.innerHTML = nameHTML;
      }
      container.appendChild(span);
    });
    // Add notes about co-first and co-advisor authors if any exist - on same line
    const hasCoFirst = (authors || []).some(a => a.coFirst);
    const hasCoAdvisor = (authors || []).some(a => a.coAdvisor);
    if (hasCoFirst || hasCoAdvisor) {
      const note = document.createElement("span");
      note.className = "author-note";
      const parts = [];
      if (hasCoFirst) parts.push("* Equal contribution");
      if (hasCoAdvisor) parts.push("† Equal advising");
      note.textContent = parts.join(" • ");
      note.style.cssText = "color: var(--muted); font-size: 0.85rem; margin-left: 8px; white-space: nowrap;";
      container.appendChild(note);
    }
  }

  function renderTags(container, tags) {
    container.innerHTML = "";
    if (!tags || tags.length === 0) return;
    
    (tags || []).forEach(tag => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      container.appendChild(span);
    });
  }
  
  function renderPeople(container, authors) {
    container.innerHTML = "";
    (authors || []).forEach(a => {
      const card = document.createElement("a");
      card.className = "person";
      card.href = a.links[0];
      card.target = "_blank";
      card.rel = "noopener";
      const mark = a.coFirst ? "*" : a.coAdvisor ? "†" : "";
      card.innerHTML = `
        <img src="${a.photo}" alt="" loading="lazy" />
        <div>
          <div class="name">${a.name}<sup>${mark}</sup></div>
          <div class="meta">${a.affil}</div>
        </div>
      `;
      container.appendChild(card);
    });
    // Add notes about co-first and co-advisor on same line
    const hasCoFirst = (authors || []).some(a => a.coFirst);
    const hasCoAdvisor = (authors || []).some(a => a.coAdvisor);
    if (hasCoFirst || hasCoAdvisor) {
      const noteDiv = document.createElement("div");
      noteDiv.className = "author-notes";
      noteDiv.style.cssText = "margin-top: 12px; color: var(--muted); font-size: 0.9rem; width: 100%;";
      const notes = [];
      if (hasCoFirst) notes.push("* Equal contribution");
      if (hasCoAdvisor) notes.push("† Equal advising");
      noteDiv.textContent = notes.join(" • ");
      container.appendChild(noteDiv);
    }
  }
  
  function setupCopyBibtex(text) {
    const btn = el("copy-bib");
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = "Copy BibTeX"), 1100);
      } catch {
        btn.textContent = "Copy failed";
        setTimeout(() => (btn.textContent = "Copy BibTeX"), 1100);
      }
    });
  }
  
  function renderFeaturedAndStrip(featured, gallery) {
    const featuredImg = el("featured-img");
    const featuredCap = el("featured-caption");
    const strip = el("thumb-strip");
    const stripWrap = strip.parentElement;
    
    // Remove any existing show more button
    const existingBtn = stripWrap.querySelector("#show-more-figures");
    if (existingBtn) existingBtn.remove();
  
    // Filter out System_Overview.png from gallery if it's the teaser
    const systemOverviewPath = "assets/img/figures/System_Overview.png";
    const filteredGallery = (gallery || []).filter(f => f.src !== systemOverviewPath);
    
    if (filteredGallery.length === 0) return;
    
    let currentIndex = 0;
    let autoRotateInterval = null;
    let isPaused = false;
    
    // Function to update featured image
    function updateFeatured(index) {
      const figure = filteredGallery[index];
      featuredImg.src = figure.src;
      featuredImg.alt = figure.alt || "Figure";
      safeText(featuredCap, figure.caption || "");
      
      // Update active state in thumbnails
      [...strip.querySelectorAll(".thumb")].forEach((thumb, idx) => {
        thumb.classList.toggle("active", idx === index);
      });
    }
    
    // Function to start auto-rotation
    function startAutoRotate() {
      if (autoRotateInterval) clearInterval(autoRotateInterval);
      autoRotateInterval = setInterval(() => {
        if (!isPaused) {
          currentIndex = (currentIndex + 1) % filteredGallery.length;
          updateFeatured(currentIndex);
        }
      }, 4000); // Change every 4 seconds
    }
    
    // Function to pause auto-rotation
    function pauseAutoRotate() {
      isPaused = true;
    }
    
    // Function to resume auto-rotation
    function resumeAutoRotate() {
      isPaused = false;
    }
    
    // Initialize with first figure
    updateFeatured(0);
    
    // Pause on hover, resume on leave
    const featuredFigure = featuredImg.closest('.featured-figure');
    if (featuredFigure) {
      featuredFigure.addEventListener('mouseenter', pauseAutoRotate);
      featuredFigure.addEventListener('mouseleave', resumeAutoRotate);
    }
    
    // Show first 3 by default, rest hidden
    const initialCount = 3;
    let showingAll = false;
    
    strip.innerHTML = "";
    filteredGallery.forEach((f, idx) => {
      const t = document.createElement("div");
      t.className = "thumb" + (idx === 0 ? " active" : "");
      if (idx >= initialCount) {
        t.style.display = "none";
      }
      t.innerHTML = `
        <img src="${f.src}" alt="${f.alt || "Figure"}" loading="lazy" />
        <div class="cap">${f.caption || ""}</div>
      `;
      t.addEventListener("click", () => {
        currentIndex = idx;
        updateFeatured(idx);
        pauseAutoRotate();
        // Resume after 10 seconds of inactivity
        setTimeout(() => {
          resumeAutoRotate();
        }, 10000);
      });
      strip.appendChild(t);
    });
    
    // Start auto-rotation
    startAutoRotate();
    
    // Show more button
    if (filteredGallery.length > initialCount) {
      const btn = document.createElement("button");
      btn.id = "show-more-figures";
      btn.className = "btn secondary";
      btn.textContent = `Show ${filteredGallery.length - initialCount} more figures`;
      btn.style.marginTop = "12px";
      btn.addEventListener("click", () => {
        showingAll = !showingAll;
        [...strip.querySelectorAll(".thumb")].forEach((thumb, idx) => {
          if (idx >= initialCount) {
            thumb.style.display = showingAll ? "flex" : "none";
          }
        });
        btn.textContent = showingAll 
          ? "Show fewer figures" 
          : `Show ${filteredGallery.length - initialCount} more figures`;
      });
      stripWrap.appendChild(btn);
    }
  }
  
  function renderLogos(container, institutions) {
    for (const inst of institutions) {
      const link = document.createElement("a");
      link.className = "logo-card";
      link.href = inst.href;
      link.target = "_blank";
      link.rel = "noopener";
      link.title = inst.name;
      const img = document.createElement("img");
      img.src = inst.logoSrc;
      img.alt = inst.name;
      img.loading = "lazy";
      link.appendChild(img);
      container.appendChild(link);
    }
  }

  (async function main(){
    const p = await loadPaper();
  
    document.title = p.shortTitle || p.title;
  
    safeText(el("paper-venue"), p.venueLine);
    safeText(el("paper-title"), p.title);
    safeText(el("paper-subtitle"), p.subtitle);
  
    renderAuthorsPills(el("author-list"), p.authors);
  
    const cta = el("cta-row");
    cta.innerHTML = "";
    (p.buttons || []).forEach(b => cta.appendChild(makeButton(b)));
  
    renderTags(el("tags-row"), p.tags);
  
    safeText(el("paper-affils"), p.affiliationsLine);
  
    el("teaser-img").src = p.teaser?.src || "assets/img/teaser.jpg";
    el("teaser-img").alt = p.teaser?.alt || "Teaser";
    safeText(el("teaser-caption"), p.teaser.caption);
  
    safeText(el("paper-abstract"), p.abstract);
  
    renderFeaturedAndStrip(p.featuredFigure, p.galleryFigures);
  
    setupVideoPlayer(p.video);

  
    renderPeople(el("people-grid"), p.authors);
    renderLogos(el("labs"), p.labs);
    renderLogos(el("universities"), p.universities);
  

  
    safeText(el("doi-line"), p.doi ? `DOI: ${p.doi}` : "");
    safeText(el("bibtex-block"), p.bibtex);
    setupCopyBibtex(p.bibtex);
  
    safeText(el("footer-left"), p.footerLeft || "");
    safeText(el("last-updated"), p.lastUpdated ? `Last updated: ${p.lastUpdated}` : "");
  })();
  