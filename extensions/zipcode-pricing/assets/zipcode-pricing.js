(function () {
  /**
   * Initializes pricing widget component instance.
   */
  function initZipPricing(card) {
    const blockId = card.dataset.blockId;
    const productId = card.dataset.productId;
    const variantId = card.dataset.variantId;
    const apiUrl = card.dataset.apiUrl;

    const input = card.querySelector(`#ZipCodeInput-${blockId}`);
    const button = card.querySelector(`#CheckPriceBtn-${blockId}`);
    
    const lastCheckedContainer = card.querySelector(`#ZipPricingLastChecked-${blockId}`);
    const lastCheckedBadge = lastCheckedContainer ? lastCheckedContainer.querySelector('.last-checked-zip-badge') : null;
    
    const resultContainer = card.querySelector(`#ZipPricingResult-${blockId}`);
    const resultPrice = resultContainer ? resultContainer.querySelector('.result-price') : null;
    
    const errorContainer = card.querySelector(`#ZipPricingError-${blockId}`);
    const errorMsg = errorContainer ? errorContainer.querySelector('.error-msg') : null;
    
    const btnText = button ? button.querySelector('.btn-text') : null;
    const btnSpinner = button ? button.querySelector('.btn-spinner') : null;

    if (!input || !button) return;

    // Cache original button label
    if (btnText) {
      button.dataset.originalText = btnText.textContent;
    }

    // Retrieve cached values from localStorage
    const storageKey = `zipcode-pricing-${productId}`;
    const cachedZip = localStorage.getItem(storageKey);
    if (cachedZip) {
      updateLastCheckedBadge(cachedZip);
      input.value = cachedZip; // Prepopulate for convenience
    }

    button.addEventListener('click', async function () {
      // Clear past UI layouts
      hideElement(errorContainer);
      hideElement(resultContainer);
      
      const zipCode = input.value.trim();

      // Client-side format checks
      if (!zipCode) {
        showError("ZIP code is required.");
        return;
      }

      if (!/^\d{5}$/.test(zipCode)) {
        showError("ZIP code must be exactly 5 digits.");
        return;
      }

      // Lock input states
      setLoading(true);

      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            productId: productId,
            variantId: variantId,
            zipCode: zipCode
          })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || "Failed to fetch pricing for this region.");
        }

        // Cache checked ZIP in local storage
        localStorage.setItem(storageKey, zipCode);
        updateLastCheckedBadge(zipCode);

        // Update returned price layout
        if (resultPrice) {
          resultPrice.textContent = formatCurrency(data.price);
        }
        showElement(resultContainer);
      } catch (err) {
        showError(err.message || "An unexpected error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    });

    // Handle Enter keyboard events
    input.addEventListener('keydown', function(event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        button.click();
      }
    });

    function setLoading(isLoading) {
      if (isLoading) {
        button.disabled = true;
        input.disabled = true;
        if (btnSpinner) btnSpinner.classList.remove('hidden');
        if (btnText) btnText.textContent = "Checking...";
        card.classList.add('loading');
      } else {
        button.disabled = false;
        input.disabled = false;
        if (btnSpinner) btnSpinner.classList.add('hidden');
        if (btnText) btnText.textContent = button.dataset.originalText || "Check Price";
        card.classList.remove('loading');
      }
    }

    function showError(message) {
      if (errorMsg) {
        errorMsg.textContent = message;
      }
      showElement(errorContainer);
    }

    function updateLastCheckedBadge(zip) {
      if (lastCheckedBadge && lastCheckedContainer) {
        lastCheckedBadge.textContent = zip;
        showElement(lastCheckedContainer);
      }
    }

    function hideElement(el) {
      if (el) el.classList.add('hidden');
    }

    function showElement(el) {
      if (el) el.classList.remove('hidden');
    }

    function formatCurrency(amount) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(amount);
    }
  }

  /**
   * Scans and initializes all widget cards.
   */
  function initAll() {
    const cards = document.querySelectorAll('.zip-pricing-card');
    cards.forEach(card => {
      if (!card.dataset.initialized) {
        card.dataset.initialized = 'true';
        initZipPricing(card);
      }
    });
  }

  // Load listeners
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  // Theme customizer dynamic re-loads
  document.addEventListener('shopify:section:load', initAll);
  document.addEventListener('shopify:block:load', initAll);
})();
