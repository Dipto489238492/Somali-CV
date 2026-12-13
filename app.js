document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "somali_cv_builder_v1";

  // DOM References
  const body = document.body;
  const toggleEditBtn = document.getElementById("toggleEditBtn");
  const editStateLabel = document.getElementById("editStateLabel");
  const photoInput = document.getElementById("photoInput");
  const photoTrigger = document.getElementById("photoTrigger");
  const profilePhoto = document.getElementById("profilePhoto");
  const photoPlaceholder = document.getElementById("photoPlaceholder");
  const photoZoom = document.getElementById("photoZoom");
  const photoPosY = document.getElementById("photoPosY");
  const swapSectionsBtn = document.getElementById("swapSectionsBtn");
  const resetBtn = document.getElementById("resetBtn");
  const printBtn = document.getElementById("printBtn");
  const mainSections = document.getElementById("mainSections");
  const experienceSection = document.getElementById("experienceSection");
  const educationSection = document.getElementById("educationSection");
  const editableElements = document.querySelectorAll(".editable");

  // App State
  let isEditMode = true;
  const defaults = {};

  // Capture initial HTML defaults so Reset works cleanly
  editableElements.forEach((el) => {
    const key = el.dataset.key;
    if (key) {
      defaults[key] = el.innerHTML;
    }
  });

  // =========================================
  // 1. LOCAL STORAGE HELPERS
  // =========================================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      console.warn("Could not read saved CV state:", err);
      return {};
    }
  }

  function saveState(partial) {
    try {
      const current = loadState();
      const updated = { ...current, ...partial };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.warn("Could not save CV state (storage limit may be reached):", err);
    }
  }

  // =========================================
  // 2. EDIT MODE TOGGLE & LIVE AUTO-SAVE
  // =========================================
  function applyEditMode(enabled) {
    isEditMode = enabled;
    body.classList.toggle("edit-mode", enabled);
    editStateLabel.textContent = enabled ? "ON" : "OFF";

    editableElements.forEach((el) => {
      el.setAttribute("contenteditable", enabled ? "true" : "false");
    });
  }

  toggleEditBtn.addEventListener("click", () => {
    applyEditMode(!isEditMode);
  });

  // Save changes on input + keep pasted text clean (no messy external styles)
  editableElements.forEach((el) => {
    const key = el.dataset.key;
    if (!key) return;

    el.addEventListener("input", () => {
      const state = loadState();
      const fields = state.fields || {};
      fields[key] = el.innerHTML;
      saveState({ fields });
    });

    el.addEventListener("paste", (e) => {
      e.preventDefault();
      const plainText = (e.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, plainText);
    });
  });

  // =========================================
  // 3. PHOTO UPLOAD, COMPRESSION & POSITIONING
  // =========================================
  function setPhotoDisplay(dataUrl) {
    if (dataUrl) {
      profilePhoto.src = dataUrl;
      profilePhoto.classList.remove("hidden");
      photoPlaceholder.classList.add("hidden");
    } else {
      profilePhoto.removeAttribute("src");
      profilePhoto.classList.add("hidden");
      photoPlaceholder.classList.remove("hidden");
    }
  }

  function applyPhotoTransforms(zoom, posY) {
    document.documentElement.style.setProperty("--photo-zoom", zoom);
    document.documentElement.style.setProperty("--photo-pos-y", `${posY}%`);
    photoZoom.value = zoom;
    photoPosY.value = posY;
  }

  // Resize photo slightly via Canvas so it prints sharply while staying small in localStorage
  function processAndStorePhoto(file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;

        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        const compressedUrl = canvas.toDataURL("image/jpeg", 0.92);
        setPhotoDisplay(compressedUrl);
        applyPhotoTransforms(1, 50);
        saveState({ photo: compressedUrl, photoZoom: 1, photoPosY: 50 });
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  photoTrigger.addEventListener("click", () => {
    photoInput.click();
  });

  photoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }
    processAndStorePhoto(file);
    photoInput.value = "";
  });

  photoZoom.addEventListener("input", () => {
    const zoom = parseFloat(photoZoom.value);
    const posY = parseInt(photoPosY.value, 10);
    applyPhotoTransforms(zoom, posY);
    saveState({ photoZoom: zoom });
  });

  photoPosY.addEventListener("input", () => {
    const zoom = parseFloat(photoZoom.value);
    const posY = parseInt(photoPosY.value, 10);
    applyPhotoTransforms(zoom, posY);
    saveState({ photoPosY: posY });
  });

  // =========================================
  // 4. SWAP WORK EXPERIENCE & EDUCATION ORDER
  // =========================================
  function applySectionOrder(order) {
    if (order === "edu-first") {
      mainSections.appendChild(educationSection);
      mainSections.appendChild(experienceSection);
    } else {
      mainSections.appendChild(experienceSection);
      mainSections.appendChild(educationSection);
    }
  }

  swapSectionsBtn.addEventListener("click", () => {
    const isEduFirst = mainSections.firstElementChild === educationSection;
    const nextOrder = isEduFirst ? "exp-first" : "edu-first";
    applySectionOrder(nextOrder);
    saveState({ sectionOrder: nextOrder });
  });

  // =========================================
  // 5. RESET & PRINT TO A4 PDF
  // =========================================
  resetBtn.addEventListener("click", () => {
    const confirmed = confirm("Reset all edited text, photo, and section order back to default?");
    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    editableElements.forEach((el) => {
      const key = el.dataset.key;
      if (key && defaults[key] !== undefined) {
        el.innerHTML = defaults[key];
      }
    });

    setPhotoDisplay(null);
    applyPhotoTransforms(1, 50);
    applySectionOrder("exp-first");
  });

  printBtn.addEventListener("click", () => {
    if (document.activeElement && document.activeElement.blur) {
      document.activeElement.blur();
    }
    window.print();
  });

  // =========================================
  // 6. INITIALIZE FROM SAVED STATE
  // =========================================
  const saved = loadState();

  if (saved.fields) {
    editableElements.forEach((el) => {
      const key = el.dataset.key;
      if (key && saved.fields[key] !== undefined) {
        el.innerHTML = saved.fields[key];
      }
    });
  }

  if (saved.photo) {
    setPhotoDisplay(saved.photo);
  }

  applyPhotoTransforms(
    saved.photoZoom !== undefined ? saved.photoZoom : 1,
    saved.photoPosY !== undefined ? saved.photoPosY : 50
  );

  applySectionOrder(saved.sectionOrder || "exp-first");
  applyEditMode(true);
});
