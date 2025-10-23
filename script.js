/***************************************************
 * Building the "background blur on scroll" page
 * 
 * @author (Anyanwu Benedict Chukwuemeka)
 * @version (v0.01)
 ***************************************************/


    const mvs_items = 
    [
        {
            mvs_img: `images/coding.jpg`,
            mvs_cat: `Technology`,
            mvs_grp: `Web`,
            mvs_time: `Just Now`,
            mvs_ttl: `Web Development: New Heights Attained - The growth of a limitless endeavour`,
        },
        {
            mvs_img: `images/watch.jpg`,
            mvs_cat: `Entertainment`,
            mvs_grp: `Streaming`,
            mvs_time: `Just Now`,
            mvs_ttl: `Bleach: The Next Season - Get ready for the next season of bleach`,
        },
        {
            mvs_img: `images/suv.jpg`,
            mvs_cat: `Engineering`,
            mvs_grp: `Cars`,
            mvs_time: `Just Now`,
            mvs_ttl: `Offroad Vehicle: The Special Edition Grey - A new sportier & more luxurious version of the classic series`,
        },
    ];


// INITIALIZATION

    function initApp()
    {
        const baseImg = document.createElement("img");
        baseImg.src = `images/base.png`;

        // Ensures the base image has loaded before proceeding
        baseImg.addEventListener("load", () => 
        {
            console.log("xxdd")
            document.body.insertAdjacentHTML(
                `afterbegin`,
                `
                    <div class="wrapper" id="root">
                        <div class="base">
                            <div class="sticky_sect_bdr">
                                <div class="sticky_sect_box">
                                    <h1 class="sticky_sect_text mjr">Background Blur On-scroll</h1>
                                    <h1 class="sticky_sect_text mnr">Scroll down</h1>
                                    <div class="sticky_sect_icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="sticky_sect_svg">
                                            <path fill-rule="evenodd" d="M12 3.25a.75.75 0 0 1 .75.75v14.19l4.72-4.72a.75.75 0 1 1 1.06 1.06l-6 6a.75.75 0 0 1-1.06 0l-6-6a.75.75 0 1 1 1.06-1.06l4.72 4.72V4a.75.75 0 0 1 .75-.75" clip-rule="evenodd" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <section class="moving_sect_bdr">
                                <div class="moving_sect_box">
                                    ${
                                        mvs_items.map((item) => 
                                        {
                                            const {
                                                mvs_img = item.mvs_img,
                                                mvs_cat = item.mvs_cat,
                                                mvs_grp = item.mvs_grp,
                                                mvs_time = item.mvs_time,
                                                mvs_ttl = item.mvs_ttl,
                                            } = item;

                                            return `
                                                <div class="mvs_bdr">
                                                    <div class="mvs_box">
                                                        <div class="mvs_thumb_bdr">
                                                            <div class="mvs_thumb_box">
                                                                <img src="${mvs_img}" alt="thumbnail image" class="mvs_thumb_img"
                                                                    onload="if(!(this.parentElement.classList.contains('loaded'))) this.parentElement.classList.add('loaded')"
                                                                    onerror="if(!(this.parentElement.classList.contains('failed'))) this.parentElement.classList.add('failed')"
                                                                >
                                                            </div>
                                                        </div>
                                                        <div class="mvs_sub_bdr">
                                                            <div class="mvs_sub_box">
                                                                <p class="mvs_sub_txt">${mvs_cat}</p>
                                                                <p class="mvs_sub_txt">•</p>
                                                                <p class="mvs_sub_txt">${mvs_grp}</p>
                                                                <p class="mvs_sub_txt">•</p>
                                                                <p class="mvs_sub_txt">${mvs_time}</p>
                                                            </div>
                                                        </div>
                                                        <div class="mvs_ttl_bdr">
                                                            <div class="mvs_ttl_box">
                                                                <h2 class="mvs_ttl_txt">${mvs_ttl}</h2>
                                                            </div>
                                                        </div>
                                                        <a onclick="console.log('View all my projects at https://acbennny.netlify.app')" class="mvs_lnk"></a>
                                                    </div>
                                                </div>
                                            `;
                                        }).join("")
                                    }
                                </div>
                            </section>
                        </div>
                    </div>
                `
            );

            startApp();
        });
    }
    window.addEventListener("load", initApp);



// STARTING THE APP FUNCTIONALITIES

    function startApp()
    {
        const theRoot = document.querySelector("#root");
        const theMvSectBdr = document.querySelector(".moving_sect_bdr");

        // Update effect multiplier as user scrolls
        const upd_effect_multiplier = () =>
        {
            if(!(theMvSectBdr.classList.contains("isIntersecting"))) return theRoot.style.setProperty('--ac-effect-multiplier', '0');

            const rect = theMvSectBdr.getBoundingClientRect();
            const rootTop = 0;
            const rootBottom = window.innerHeight || document.documentElement.clientHeight;

            const visibleTop = Math.max(rect.top, rootTop);
            const visibleBottom = Math.min(rect.bottom, rootBottom);

            const intersection = Math.max(0, visibleBottom - visibleTop);

            // Normalize by the smaller of element height and viewport height
            const denom = Math.max(1, Math.min(rect.height, rootBottom - rootTop));
            const multiplier = intersection / denom;

            const effMulti = Math.min(1, Math.max(0, multiplier)).toFixed(3);
            theRoot.style.setProperty('--ac-effect-multiplier', effMulti);
        }
        window.addEventListener("scroll", upd_effect_multiplier);

        // Update fixedCtntH when viewport height/width changes 
        const upd_fixed_ctnt_h = () => 
        {
            theRoot.style.setProperty(`--ac-fixed-ctnt-h`, `${Math.floor(window.innerHeight)}px`);
        }
        window.addEventListener("change", upd_fixed_ctnt_h);
        window.addEventListener("resize", upd_fixed_ctnt_h);

        // Ensures the "moving section" is intersecting the viewport before updating the effect multiplier 
        const observer = new IntersectionObserver((entries) => 
        {
            if(entries[0].isIntersecting) 
            {
                theMvSectBdr.classList.add("isIntersecting");
            }
            else
            {
                theMvSectBdr.classList.remove("isIntersecting");
            }
        }, 
        {
            threshold: [0, 1]
        });
    
        observer.observe(theMvSectBdr);

        // Initial attribute declaration
        upd_fixed_ctnt_h();
        upd_effect_multiplier();
    }
