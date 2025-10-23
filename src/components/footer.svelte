<script lang="ts">

import { onMount } from "svelte";
import { letterSlideIn, maskSlideIn } from "../animations";

let footerContainer;
let logoElem, creditsElem, statusElem, fullEmailLinkElem;
let signaturePath1; //, signaturePath2, signaturePath3, signaturePath4; 

let currentYear = new Date().getFullYear();

onMount(() => {
    introAnimations();
});

function introAnimations() {
    // Scroll activated animations powered by anime instead of svelte transitions
	const logoAnimate = maskSlideIn(logoElem, {});
	const statusAnimate = letterSlideIn(statusElem, { delay: 6, initDelay: 100 });
    const fullEmailLinkAnimate = letterSlideIn(fullEmailLinkElem, { delay: 6, initDelay: 150 });
    const creditsAnimate = maskSlideIn(creditsElem, { delay: 150 });

    // Intersection observer to run animations when footer is in scroll view
    let animationObserver = new IntersectionObserver((entries) => { 
        entries.forEach(entry => {
            if (entry.isIntersecting) {

				logoAnimate.anime();
                creditsAnimate.anime();
                statusAnimate.anime();
				fullEmailLinkAnimate.anime();

                // Signature SVG animation
                let animation = [{ strokeDashoffset: '0' }];

                // Signature animation using svg strokDashOffset
                signaturePath1.animate(animation, {
                    duration: 1000,
                    delay: 0,
                    easing: 'cubic-bezier(.72,.3,.25,1)',
                    fill: 'forwards' 
                });
                /*signaturePath2.animate(animation, {
                    duration: 300,
                    delay: 1000,
                    easing: 'cubic-bezier(.47,.41,.26,1)',
                    fill: 'forwards' 
                });
                signaturePath3.animate(animation, {
                    duration: 200,
                    delay: 1300,
                    easing: 'cubic-bezier(.47,.41,.26,1)',
                    fill: 'forwards' 
                });
                signaturePath4.animate(animation, {
                    duration: 1000,
                    delay: 1500,
                    easing: 'cubic-bezier(.47,.41,.26,1)',
                    fill: 'forwards' 
                });
                */
                animationObserver.disconnect();
            }
        });
    }, {
        root: null,
        threshold: 0.4
    });

    animationObserver.observe(footerContainer);
}

</script>



<div class="footer-wrapper" bind:this={footerContainer}>
    <!-- Left side -->
    <div class="flex-wrapper">
        <div class="logo-wrapper">
            <div class="inline-flex" bind:this={logoElem}>
                <img src="assets/imgs/logo1 (1).svg" alt="mh logo" class="logo">
            </div>
        </div>

        <div class="status-wrapper">
            <p class="large-text" bind:this={statusElem}>
                Do you have an idea or an innovative project?<br>you may reach me on my email.
            </p>
            <a class="button large-text" bind:this={fullEmailLinkElem} href="mailto:gsdev.creative@gmail.com" target="_blank">gsdev.creative@gmail.com</a>
        </div>
        
        <div class="credits-wrapper" bind:this={creditsElem}>
            <p class="year">© {currentYear}</p>
            <p class="credits">
                designed and developed by Gabriele Serafini<br> GsDev Creative Web Solutions
            </p>
        </div>
    </div>

    <!-- Right side -->
	<div class="flex-wrapper decor">
        <!-- SVG Signature -->
        <!--
        <svg id="signature" class="name-signature" x="0px" y="0px" viewBox="0 0 190 136.9" style="stroke: rgb(79, 78, 85);">
            <g>
                <path
                    bind:this={signaturePath1}
                    class="path-1"
                    style="fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
                    d="M38.1,51c0,0,4.9-34.4,39.6-37.7c11.1-1.1-11.5,86.2-48.9,87.5c-18.5,0.6,19-69.3,51.7-84.4c21.3-9.8,15.3,26,15.3,26s6.2-9.3,7.9-6.1c1.7,3.1,0.1,5.1,6.9-1.9c1-1.2,13.9,3.3,18.8-1.3c1.4-1.3,6.4,1.3,6.4,1.3"/>
                <path
                    bind:this={signaturePath2}
                    class="path-2"
                    style="fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
                    d="M132.2,48.3l-23.9,78.8"/>
                <path
                    bind:this={signaturePath3}
                    class="path-3"
                    style="fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
                    d="M110.3,55.3c0,0-0.7,11.7-2.8,18s-6.7,20.2-6.9,24.1"/>
                <path
                    bind:this={signaturePath4}
                    class="path-4"
                    style="fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
                    d="M122,74.4c0,0-5.9-8-17.1-6.7c-11.1,1.3-20.2,11.3-21.1,12.6c-0.9,1.3-10,9.6,2.2,15s38.9-7.2,38.9-7.2s17.8-10,18.9-10s-4.6,5.9-4.3,7.2c0.4,1.3,2.8,2,7.2-1.5c1-0.8,17.2-0.8,22.2,1c1.9,0.7,3.5-0.2,5-1.4c1-0.8,9.4,2,9.4,2"/>
            </g>
        </svg>
        -->
        <svg viewBox="0 0 282 219" fill="none" class="name-signature" x="0px" y="0px" style="stroke: rgb(79, 78, 85);">
            <path 
                bind:this={signaturePath1}
                class="path-1"
                d="M45 81C60.7785 71.3576 75.5908 60.3148 86.7778 45.3333C94.3521 35.19 99.565 14.7718 89.3333 4.27777C85.0998 -0.0643461 79.6214 1.72226 74.6111 3.77777C56.2135 11.3255 39.5728 25.4239 25.3333 39C17.3977 46.566 0.370571 63.8766 7.61111 76.8333C13.4109 87.212 34.1841 82.2532 42.6667 80.2222C56.9765 76.7959 76.3699 70.672 85.6667 57.8889C89.5706 52.521 77.667 68.4872 73.8889 73.9444C56.6828 98.7977 42.5902 125.202 31.7778 153.444C24.1369 173.403 20.0298 195.595 7.66667 213.5C7.11969 214.292 2.42844 219.451 2.05556 215.722C1.55433 210.71 2.52614 205.822 4.44445 201.167C15.9263 173.304 34.5314 146.293 54.4444 123.778C65.5566 111.213 78.0001 99.7916 90.2222 88.3333C95.0421 83.8147 99.755 77.9278 105.111 74C109.845 70.5286 99.9484 84.5737 98 90.1111C95.2086 98.0445 107.308 87.2397 110.222 85.2222C111.119 84.6012 112.978 85.0049 114 84.7778C117.794 83.9347 120.878 80.8694 123.889 78.6111C126.477 76.67 129.109 74.2231 132 72.7778C136.967 70.2944 147.466 66.9629 153 68.5C161.521 70.867 169.531 65.1274 176 60.3333C177.434 59.2709 183.296 52.7379 181.389 57.6111C180.904 58.8514 175.424 66.9495 180.111 65.7778C186.648 64.1435 192.193 58.2913 196.778 53.7778C200.908 49.7119 208.286 43.6774 209.889 37.6667C210.242 36.3417 209.922 35.9225 208.556 36.8333C198.53 43.517 189.054 52.7061 181.444 62C176.318 68.2616 180.08 66.1185 183 62.5555C188.445 55.9132 192.543 47.597 194.667 39.2778C195.872 34.555 194.31 34.8587 191.389 38.2222C189.435 40.4724 186.034 43.7661 185.944 47C185.736 54.4895 197.988 51.4889 201.444 50C207.337 47.4623 212.83 43.3578 217.889 39.4444C219.285 38.3643 219.295 38.4447 218.389 40.0555C217.22 42.1341 215.696 43.5846 214.222 45.2222C212.478 47.1605 213.879 48.7164 210.944 51.4444C198.375 63.1285 186.058 75.0752 173.611 86.8889C154.283 105.234 173.625 86.8172 159 100.611C156.799 102.688 150.012 108.451 152.778 107.222C161.499 103.346 171.283 89.3791 177.222 82.8889C194.956 63.5114 213.91 43.1638 226.389 19.8333C226.981 18.727 234.515 4.63807 228 4.99999C226.001 5.11103 223.088 7.33247 221.333 8.22222C204.574 16.72 189.973 32.2587 179.389 47.4444C175.203 53.4506 172.029 59.905 168 66C160.826 76.8529 153.996 89.2126 148.778 101.111C145.811 107.875 145.749 110.808 153.778 108.667C162.704 106.286 171.453 103.206 179.889 99.4444C182.631 98.2219 187.784 93.2053 188.278 96.1667C188.491 97.446 186.588 98.1468 185.611 99C180.694 103.295 172.295 110.156 167.944 113.722C144.986 132.542 121.807 150.982 97 167.333C90.8954 171.357 84.8222 175.116 78.2222 178.222C77.6538 178.49 73.4661 181.352 74.6111 179.889C81.9914 170.459 92.1612 162.108 100.778 154C124.415 131.758 148.873 110.451 173.222 89C191.842 72.5969 211.136 56.2263 229 39C233.844 34.3288 236.745 30.3948 237.778 23.5555C237.867 22.9668 238.759 16.1296 237.833 15.6667C236.577 15.0387 235.583 17.3808 234.667 18.4444C229.048 24.9649 222.996 32.868 218 39.5555C201.393 61.7829 188.813 84.3047 178 109.778C172.366 123.05 166.364 136.42 162.444 150.333C161.362 154.174 159.568 159.302 160.056 163.444C160.595 168.028 166.283 160.567 166.889 159.889C182.107 142.844 198.6 125.54 211.667 106.778C213.907 103.561 214 100.643 214 105.556C214 109.015 210.887 114.525 216.111 113.944C221.206 113.378 225.9 111.589 231.056 110.944C236.185 110.303 241.337 108 246.5 108C249.356 108 249.813 101.36 251.556 103C255.352 106.573 258.4 104.007 263.222 103.222C268.84 102.308 271.506 109.643 277.556 106.778C281.484 104.917 280 95.4509 280 92" 
                stroke="white" 
                stroke-width="3" 
                stroke-linecap="round"
                id="signature"
            />
        </svg>
    </div>
</div>



<style lang="sass">

@import "../consts.sass"
@include textStyles()

.footer-wrapper
    width: 100vw
    background-color: #131314
    display: flex
    flex-direction: row
    justify-content: space-between
    padding: 15vh 13vw
    margin-top: 25vh
    box-sizing: border-box

    @media only screen and (max-width: 950px)
        .flex-wrapper.decor
            display: none !important

    @media only screen and (max-width: 950px)
        flex-direction: column-reverse

        .flex-wrapper:not(:first-child)
            margin-bottom: 15vh

    .inline-flex
        flex-grow: 1
        display: flex
        flex-direction: row
        align-items: center


    .logo-wrapper
        margin-bottom: 5vh

        .logo
            display: inline-block
            height: 15vh
            width: 15vh
            position: relative
            right: 28px
            margin-top: -20px

    .status-wrapper
        .button.large-text
            margin-top: 2vh

    .credits-wrapper
        margin-top: 5vh
        color: rgba(255,255,255,0.3)

        p.year
            margin-bottom: 1vh
            font-family: $font
            font-size: 1.8vh
            font-weight: normal
            color: rgba(255,255,255,0.3)

        .credits
            font-size: 1.5vh
            line-height: 125%
            white-space: nowrap
            color: rgba(255,255,255,0.3)

    .large-text
        font-size: 2.5vh

        @media only screen and (max-width: 950px)
            br
                display: none

    .flex-wrapper.decor
        display: flex
        flex-direction: column
        justify-content: center

        .name-signature
            width: 20vh

#signature
    stroke-dasharray: 2115.357177734375
    stroke-dashoffset: 2115.357177734375

</style>