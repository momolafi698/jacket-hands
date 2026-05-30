/* -------------------------------------------------------------
   JACKET HANDS - INTERACTION SCRIPTS
   ------------------------------------------------------------- */

console.log("[JH Debug] Initialisation du script Jacket Hands...");

document.addEventListener("DOMContentLoaded", () => {
    console.log("[JH Debug] DOM entièrement chargé. Activation des fonctionnalités.");

    // ==========================================
    // 1. MENU MOBILE (HAMBURGER)
    // ==========================================
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener("click", () => {
            const isActive = navMenu.classList.toggle("active");
            mobileMenuToggle.classList.toggle("active");
            console.log(`[JH Debug] Menu mobile cliqué. État actif : ${isActive}`);
        });

        // Fermer le menu si on clique sur un lien de navigation
        const navLinks = document.querySelectorAll(".nav-link");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                if (navMenu.classList.contains("active")) {
                    navMenu.classList.remove("active");
                    mobileMenuToggle.classList.remove("active");
                    console.log("[JH Debug] Lien cliqué. Menu mobile fermé.");
                }
            });
        });
    } else {
        console.warn("[JH Debug] Éléments du menu mobile introuvables.");
    }

    // ==========================================
    // 2. GALERIE PRODUIT & MINIATURES
    // ==========================================
    const mainProductImage = document.getElementById("main-product-image");
    const thumbButtons = document.querySelectorAll(".thumb-btn");

    if (mainProductImage && thumbButtons.length > 0) {
        thumbButtons.forEach((btn, index) => {
            btn.addEventListener("click", () => {
                const targetImg = btn.getAttribute("data-img");
                
                // Mettre à jour l'image principale
                mainProductImage.src = targetImg;
                console.log(`[JH Debug] Galerie - Vignette ${index + 1} cliquée. Nouvelle image : ${targetImg}`);

                // Mettre à jour la classe active sur les vignettes
                thumbButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                // Optionnel : Désélectionner les pastilles de couleur si l'image ne correspond pas directement à une couleur définie
                syncColorDotWithImage(targetImg);
            });
        });
    } else {
        console.warn("[JH Debug] Galerie produit ou vignettes manquantes.");
    }

    // ==========================================
    // 3. SÉLECTEUR DE COULEURS
    // ==========================================
    const colorDots = document.querySelectorAll(".color-dot");

    if (colorDots.length > 0) {
        colorDots.forEach(dot => {
            dot.addEventListener("click", () => {
                const targetColor = dot.getAttribute("data-color");
                const targetImg = dot.getAttribute("data-img");
                
                console.log(`[JH Debug] Sélecteur Couleur - Choix : ${targetColor} | Image : ${targetImg}`);

                // Mettre à jour l'image principale
                if (mainProductImage) {
                    mainProductImage.src = targetImg;
                }

                // Mettre à jour l'état actif sur les pastilles de couleur
                colorDots.forEach(d => d.classList.remove("active"));
                dot.classList.add("active");

                // Mettre à jour l'état actif sur la vignette correspondante
                if (thumbButtons.length > 0) {
                    thumbButtons.forEach(btn => {
                        if (btn.getAttribute("data-img") === targetImg) {
                            btn.classList.add("active");
                        } else {
                            btn.classList.remove("active");
                        }
                    });
                }
            });
        });
    }

    // Fonction d'aide pour synchroniser la pastille de couleur quand on clique sur une vignette
    function syncColorDotWithImage(imageSrc) {
        let matched = false;
        colorDots.forEach(dot => {
            if (dot.getAttribute("data-img") === imageSrc) {
                dot.classList.add("active");
                matched = true;
                console.log(`[JH Debug] Synchronisation - Couleur synchronisée avec l'image : ${dot.getAttribute("data-color")}`);
            } else {
                dot.classList.remove("active");
            }
        });
        if (!matched) {
            console.log("[JH Debug] Synchronisation - Aucune pastille de couleur ne correspond à cette image.");
        }
    }

    // ==========================================
    // 4. SYSTÈME DE PANIER & FAVORIS
    // ==========================================
    let cartCount = 0;
    const btnAddToCart = document.getElementById("btn-add-to-cart");
    const cartBadgeCount = document.getElementById("cart-badge-count");
    const btnAddFavorites = document.getElementById("btn-add-favorites");

    // Ajout au Panier
    if (btnAddToCart && cartBadgeCount) {
        btnAddToCart.addEventListener("click", () => {
            cartCount++;
            cartBadgeCount.textContent = cartCount;
            console.log(`[JH Debug] Panier - Article ajouté. Total articles : ${cartCount}`);

            // Effet d'animation sur le badge du panier
            cartBadgeCount.classList.add("bump");
            setTimeout(() => {
                cartBadgeCount.classList.remove("bump");
            }, 300);

            // Effet visuel temporaire sur le bouton
            const originalText = btnAddToCart.querySelector(".btn-text").textContent;
            btnAddToCart.querySelector(".btn-text").textContent = "Added to Cart ✓";
            btnAddToCart.style.backgroundColor = "var(--color-accent-dark)";
            btnAddToCart.style.borderColor = "var(--color-accent-dark)";
            
            setTimeout(() => {
                btnAddToCart.querySelector(".btn-text").textContent = originalText;
                btnAddToCart.style.backgroundColor = "";
                btnAddToCart.style.borderColor = "";
                console.log("[JH Debug] Panier - Bouton réinitialisé à son style d'origine.");
            }, 1500);
        });
    } else {
        console.warn("[JH Debug] Bouton panier ou badge manquant.");
    }

    // Ajout aux Favoris
    if (btnAddFavorites) {
        btnAddFavorites.addEventListener("click", () => {
            const isFavorite = btnAddFavorites.classList.toggle("active");
            console.log(`[JH Debug] Favoris - État favori : ${isFavorite}`);
        });
    }

    // ==========================================
    // 5. MODALE GUIDE DES TAILLES
    // ==========================================
    const serviceSizesCard = document.getElementById("service-sizes");
    const sizeGuideModal = document.getElementById("size-guide-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalCloseBackdrop = document.getElementById("modal-close-backdrop");

    if (serviceSizesCard && sizeGuideModal) {
        
        // Ouvrir la modale
        serviceSizesCard.addEventListener("click", () => {
            sizeGuideModal.classList.add("active");
            sizeGuideModal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden"; // Empêcher le scroll en arrière plan
            console.log("[JH Debug] Modale Guide des Tailles - Ouverte.");
        });

        // Fonction de fermeture
        const closeModal = () => {
            sizeGuideModal.classList.remove("active");
            sizeGuideModal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = ""; // Réactiver le scroll
            console.log("[JH Debug] Modale Guide des Tailles - Fermée.");
        };

        // Fermer via la croix
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener("click", closeModal);
        }

        // Fermer via le clic à l'extérieur
        if (modalCloseBackdrop) {
            modalCloseBackdrop.addEventListener("click", closeModal);
        }

        // Fermer via la touche Échap (Keyboard Escape)
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && sizeGuideModal.classList.contains("active")) {
                closeModal();
            }
        });
    } else {
        console.warn("[JH Debug] Modale ou bouton d'ouverture introuvable.");
    }
});
