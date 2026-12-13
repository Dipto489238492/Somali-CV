document.addEventListener("DOMContentLoaded", () => {
  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbw82Ko4tqrZx0k4ulCmE2Sbp95DwLK1y0Ch0N3j94vfmkyrauEL-ShFOdCSV2JVZPU8/exec";
  const CACHE_KEY = "somali_cv_cloud_cache_v1";
  const PIN_SESSION_KEY = "somali_cv_editor_pin";

  // DOM References
  const body = document.body;
  const viewBar = document.getElementById("viewBar");
  const unlockEditBtn = document.getElementById("unlockEditBtn");
  const viewPrintBtn = document.getElementById("viewPrintBtn");
  const editorToolbar = document.getElementById("editorToolbar");
  const toggleEditBtn = document.getElementById("toggleEditBtn");
  const editStateLabel = document.getElementById("editStateLabel");
  const photoInput = document.getElementById("photoInput");
  const photoTrigger = document.getElementById("photoTrigger");
  const profilePhoto = document.getElementById("profilePhoto");
  const photoPlaceholder = document.getElementById("photoPlaceholder");
  const photoZoom = document.getElementById("photoZoom");
  const photoPosY = document.getElementById("photoPosY");
  const swapSectionsBtn = document.getElementById("swapSectionsBtn");
  const copyViewLinkBtn = document.getElementById("copyViewLinkBtn");
  const saveCloudBtn = document.getElementById("saveCloudBtn");
  const resetBtn = document.getElementById("resetBtn");
  const exitEditBtn = document.getElementById("exitEditBtn");
  const printBtn = document.getElementById("printBtn");
  const mainSections = document.getElementById("mainSections");
  const experienceSection = document.getElementById("experienceSection");
  const educationSection = document.getElementById("educationSection");
  const editableElements = document.querySelectorAll(".editable");
  const statusToast = document.getElementById("statusToast");
  const cvScaleBox = document.getElementById("cvScaleBox");
  const cvPage = document.getElementById("cvPage");

  // PIN Modal References
  const pinModal = document.getElementById("pinModal");
  const pinModalTitle = document.getElementById("pinModalTitle");
  const pinModalDesc = document.getElementById("pinModalDesc");
  const pinForm = document.getElementById("pinForm");
  const pinInput = document.getElementById("pinInput");
  const pinError = document.getElementById("pinError");
  const pinCancelBtn = document.getElementById("pinCancelBtn");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  // App State
  let isUnlocked = false;
  let isEditMode = false;
  let pinModalPurpose = "unlock"; // "unlock" | "save"
  let currentPhotoData = null;
  let currentPhotoZoom = 1;
  let currentPhotoPosY = 50;
  let currentSectionOrder = "exp-first";
  let hasUnsavedChanges = false;
  let toastTimer = null;
  const defaults = {};

  editableElements.forEach((el) => {
    const key = el.dataset.key;
    if (key) defaults[key] = el.innerHTML;
  });

  // =========================================
  // 1. TOAST & MOBILE AUTO-SCALE
  // =========================================
  function showToast(message, type = "info", duration = 3000) {
    statusToast.textContent = message;
    statusToast.className = `status-toast no-print ${type}`;
    clearTimeout(toastTimer);
    if (duration > 0) {
      toastTimer = setTimeout(() => {
        statusToast.classList.add("hidden");
      }, duration);
    }
  }

  function updateMobileScale() {
    const pageWidthPx = cvPage.offsetWidth || 794;
    const pageHeightPx = cvPage.offsetHeight || 1123;
    const availableWidth = window.innerWidth - 20;

    if (availableWidth < pageWidthPx) {
      const scale = Math.max(0.32, availableWidth / pageWidthPx);
      document.documentElement.style.setProperty("--cv-scale", scale.toFixed(4));
      cvScaleBox.style.width = `${Math.round(pageWidthPx * scale)}px`;
      cvScaleBox.style.height = `${Math.round(pageHeightPx * scale)}px`;
    } else {
      document.documentElement.style.setProperty("--cv-scale", "1");
      cvScaleBox.style.width = "";
      cvScaleBox.style.height = "";
    }
  }

  window.addEventListener("resize", updateMobileScale);
  updateMobileScale();

  // =========================================
  // 2. VIEW / EDIT MODE SWITCHING
  // =========================================
  function applyEditMode(enabled) {
    isEditMode = enabled;
    body.classList.toggle("edit-mode", enabled);
    editStateLabel.textContent = enabled ? "ON" : "OFF";
    editableElements.forEach((el) => {
      el.setAttribute("contenteditable", enabled ? "true" : "false");
    });
  }

  function enterEditView() {
    isUnlocked = true;
    body.classList.remove("is-view-mode");
    body.classList.add("is-edit-page");
    viewBar.classList.add("hidden");
    editorToolbar.classList.remove("hidden");
    photoTrigger.title = "Click to upload or change photo";
    applyEditMode(true);
  }

  function exitEditView() {
    if (hasUnsavedChanges) {
      const leave = confirm("You have unsaved changes. Return to View-Only mode anyway?");
      if (!leave) return;
    }
    isUnlocked = false;
    applyEditMode(false);
    body.classList.add("is-view-mode");
    body.classList.remove("is-edit-page");
    editorToolbar.classList.add("hidden");
    viewBar.classList.remove("hidden");
    photoTrigger.removeAttribute("title");
  }

  // =========================================
  // 3. DATA SERIALIZATION & RENDERING
  // =========================================
  function markUnsaved(flag) {
    hasUnsavedChanges = flag;
    if (!saveCloudBtn) return;
    saveCloudBtn.classList.toggle("has-unsaved", flag);
    saveCloudBtn.textContent = flag ? "☁️ Save to Cloud*" : "☁️ Save to Cloud";
  }

  function collectFields() {
    const fields = {};
    editableElements.forEach((el) => {
      const key = el.dataset.key;
      if (key) fields[key] = el.innerHTML;
    });
    return fields;
  }

  function setPhotoDisplay(dataUrl) {
    currentPhotoData = dataUrl || null;
    if (currentPhotoData) {
      profilePhoto.src = currentPhotoData;
      profilePhoto.classList.remove("hidden");
      photoPlaceholder.classList.add("hidden");
    } else {
      profilePhoto.removeAttribute("src");
      profilePhoto.classList.add("hidden");
      photoPlaceholder.classList.remove("hidden");
    }
  }

  function applyPhotoTransforms(zoom, posY) {
    currentPhotoZoom = zoom;
    currentPhotoPosY = posY;
    document.documentElement.style.setProperty("--photo-zoom", zoom);
    document.documentElement.style.setProperty("--photo-pos-y", `${posY}%`);
    if (photoZoom) photoZoom.value = zoom;
    if (photoPosY) photoPosY.value = posY;
  }

  function applySectionOrder(order) {
    currentSectionOrder = order === "edu-first" ? "edu-first" : "exp-first";
    if (currentSectionOrder === "edu-first") {
      mainSections.appendChild(educationSection);
      mainSections.appendChild(experienceSection);
    } else {
      mainSections.appendChild(experienceSection);
      mainSections.appendChild(educationSection);
    }
  }

  function applyCVData(data) {
    if (!data) return;

    if (data.fields) {
      editableElements.forEach((el) => {
        const key = el.dataset.key;
        if (key && data.fields[key] !== undefined) {
          el.innerHTML = data.fields[key];
        }
      });
    }

    setPhotoDisplay(data.photo || null);
    applyPhotoTransforms(
      data.photoZoom !== undefined ? Number(data.photoZoom) : 1,
      data.photoPosY !== undefined ? Number(data.photoPosY) : 50
    );
    applySectionOrder(data.sectionOrder || "exp-first");
  }

  function cacheLocally(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn("Local cache skipped:", err);
    }
  }

  function readLocalCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  // =========================================
  // 4. CLOUD LOAD, PIN VERIFY & CLOUD SAVE
  // =========================================
  async function loadFromCloud() {
    const cached = readLocalCache();
    if (cached) applyCVData(cached);

    showToast("Syncing latest CV...", "info", 0);
    try {
      const res = await fetch(`${SCRIPT_URL}?t=${Date.now()}`, {
        method: "GET",
        redirect: "follow"
      });
      const result = await res.json();

      if (result.status === "ok" && result.data) {
        applyCVData(result.data);
        cacheLocally(result.data);
        showToast("Latest CV loaded", "success", 1800);
      } else if (result.status === "empty") {
        statusToast.classList.add("hidden");
      } else {
        throw new Error(result.message || "Unexpected server response");
      }
    } catch (err) {
      console.error("Cloud load error:", err);
      showToast("Offline mode — showing saved copy", "error", 3000);
    }
  }

  async function verifyPinAndUnlock(pin) {
    pinSubmitBtn.disabled = true;
    pinSubmitBtn.textContent = "Checking...";
    pinError.classList.add("hidden");

    try {
      const res = await fetch(SCRIPT_URL, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "verify", pin: String(pin) })
      });
      const result = await res.json();

      if (result.status === "ok") {
        sessionStorage.setItem(PIN_SESSION_KEY, String(pin));
        closePinModal();
        enterEditView();
        showToast("Edit mode unlocked", "success", 2200);
      } else if (result.status === "unauthorized") {
        pinError.classList.remove("hidden");
        pinInput.select();
      } else {
        throw new Error(result.message || "Verification failed");
      }
    } catch (err) {
      console.error("PIN verification error:", err);
      showToast("Connection error. Please try again.", "error", 3000);
    } finally {
      pinSubmitBtn.disabled = false;
      pinSubmitBtn.textContent = pinModalPurpose === "unlock" ? "Unlock" : "Save Changes";
    }
  }

  async function pushToCloud(pin) {
    const payload = {
      action: "save",
      pin: String(pin),
      fields: collectFields(),
      photo: currentPhotoData,
      photoZoom: currentPhotoZoom,
      photoPosY: currentPhotoPosY,
      sectionOrder: currentSectionOrder
    };

    saveCloudBtn.disabled = true;
    pinSubmitBtn.disabled = true;
    showToast("Saving to Google Drive...", "info", 0);

    try {
      const res = await fetch(SCRIPT_URL, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      const result = await res.json();

      if (result.status === "ok") {
        sessionStorage.setItem(PIN_SESSION_KEY, String(pin));
        cacheLocally({
          fields: payload.fields,
          photo: payload.photo,
          photoZoom: payload.photoZoom,
          photoPosY: payload.photoPosY,
          sectionOrder: payload.sectionOrder
        });
        closePinModal();
        markUnsaved(false);
        showToast("Saved! Live link updated.", "success", 3000);
      } else if (result.status === "unauthorized") {
        sessionStorage.removeItem(PIN_SESSION_KEY);
        statusToast.classList.add("hidden");
        openPinModal("save", true);
      } else {
        throw new Error(result.message || "Save failed");
      }
    } catch (err) {
      console.error("Cloud save error:", err);
      showToast("Save failed. Check connection & try again.", "error", 3500);
    } finally {
      saveCloudBtn.disabled = false;
      pinSubmitBtn.disabled = false;
    }
  }

  // =========================================
  // 5. PIN MODAL CONTROLS
  // =========================================
  function openPinModal(purpose = "unlock", showError = false) {
    pinModalPurpose = purpose;
    if (purpose === "unlock") {
      pinModalTitle.textContent = "Unlock Edit Mode";
      pinModalDesc.textContent = "Enter your secret PIN to edit text, photo, and layout.";
      pinSubmitBtn.textContent = "Unlock";
    } else {
      pinModalTitle.textContent = "Enter Secret PIN to Save";
      pinModalDesc.textContent = "Your edits and photo will update the live view-only CV link.";
      pinSubmitBtn.textContent = "Save Changes";
    }
    pinError.classList.toggle("hidden", !showError);
    pinInput.value = "";
    pinModal.classList.remove("hidden");
    setTimeout(() => pinInput.focus(), 50);
  }

  function closePinModal() {
    pinModal.classList.add("hidden");
    pinError.classList.add("hidden");
  }

  pinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const enteredPin = pinInput.value.trim();
    if (!enteredPin) return;

    if (pinModalPurpose === "unlock") {
      verifyPinAndUnlock(enteredPin);
    } else {
      pushToCloud(enteredPin);
    }
  });

  pinCancelBtn.addEventListener("click", closePinModal);
  pinModal.addEventListener("click", (e) => {
    if (e.target === pinModal) closePinModal();
  });

  // =========================================
  // 6. SMART EDIT BUTTON & EDITOR CONTROLS
  // =========================================
  unlockEditBtn.addEventListener("click", () => {
    const cachedPin = sessionStorage.getItem(PIN_SESSION_KEY);
    if (cachedPin) {
      enterEditView();
    } else {
      openPinModal("unlock", false);
    }
  });

  if (exitEditBtn) {
    exitEditBtn.addEventListener("click", exitEditView);
  }

  toggleEditBtn.addEventListener("click", () => {
    applyEditMode(!isEditMode);
  });

  editableElements.forEach((el) => {
    el.addEventListener("input", () => {
      if (isUnlocked) markUnsaved(true);
    });

    el.addEventListener("paste", (e) => {
      if (!isUnlocked) return;
      e.preventDefault();
      const plainText = (e.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, plainText);
    });
  });

  function processPhoto(file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 650;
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

        const compressedUrl = canvas.toDataURL("image/jpeg", 0.88);
        setPhotoDisplay(compressedUrl);
        applyPhotoTransforms(1, 50);
        markUnsaved(true);
        showToast("Photo added — click Save to Cloud", "info", 2500);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  photoTrigger.addEventListener("click", () => {
    if (!isUnlocked) return;
    photoInput.click();
  });

  photoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please choose a JPG, PNG, or WebP image.", "error", 3000);
      return;
    }
    processPhoto(file);
    photoInput.value = "";
  });

  photoZoom.addEventListener("input", () => {
    applyPhotoTransforms(parseFloat(photoZoom.value), currentPhotoPosY);
    markUnsaved(true);
  });

  photoPosY.addEventListener("input", () => {
    applyPhotoTransforms(currentPhotoZoom, parseInt(photoPosY.value, 10));
    markUnsaved(true);
  });

  swapSectionsBtn.addEventListener("click", () => {
    const next = currentSectionOrder === "exp-first" ? "edu-first" : "exp-first";
    applySectionOrder(next);
    markUnsaved(true);
  });

  copyViewLinkBtn.addEventListener("click", async () => {
    const viewUrl = `${window.location.origin}${window.location.pathname}`;
    try {
      await navigator.clipboard.writeText(viewUrl);
      showToast("View-Only link copied!", "success", 2500);
    } catch {
      prompt("Copy this View-Only CV link:", viewUrl);
    }
  });

  saveCloudBtn.addEventListener("click", () => {
    const cachedPin = sessionStorage.getItem(PIN_SESSION_KEY);
    if (cachedPin) {
      pushToCloud(cachedPin);
    } else {
      openPinModal("save", false);
    }
  });

  resetBtn.addEventListener("click", () => {
    const confirmed = confirm(
      "Reset on-screen text and photo back to defaults? (Click Save to Cloud afterwards to overwrite Drive.)"
    );
    if (!confirmed) return;

    editableElements.forEach((el) => {
      const key = el.dataset.key;
      if (key && defaults[key] !== undefined) {
        el.innerHTML = defaults[key];
      }
    });
    setPhotoDisplay(null);
    applyPhotoTransforms(1, 50);
    applySectionOrder("exp-first");
    markUnsaved(true);
  });

  function triggerPrint() {
    if (document.activeElement && document.activeElement.blur) {
      document.activeElement.blur();
    }
    window.print();
  }

  viewPrintBtn.addEventListener("click", triggerPrint);
  printBtn.addEventListener("click", triggerPrint);

  window.addEventListener("beforeunload", (e) => {
    if (hasUnsavedChanges) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // Load latest cloud CV on startup
  loadFromCloud();

  // Optional: If someone opens ?mode=edit directly, prompt for PIN automatically
  const params = new URLSearchParams(window.location.search);
  if (params.get("mode") === "edit") {
    openPinModal("unlock", false);
  }
});
