<script lang="ts">

import anime from "animejs";
import { onMount } from "svelte";
import { homeAnchor, loadPagePromise } from "../store";
import { loadImage } from "../utils";


// DOM Node Binds for animations
let homeContainer; // Container
let path1, path2, path3, path4; // SVG Paths
let titleWord1, titleWord2, shortDetails, callToAction; // Elements for animations

onMount(async () => {
	// Wait for page to load
	await loadPagePromise;
	// Set navbar home link's y location to top of homeContainer
	$homeAnchor = homeContainer;

	introAnimations();
})


// Page load animations
function introAnimations() {

	let animation = [{ strokeDashoffset: '0' }];

	// Signature animation using svg strokDashOffset
	path1.animate(animation, {
		duration: 1000,
		delay: 500,
		easing: 'cubic-bezier(.72,.3,.25,1)',
		fill: 'forwards' 
	});
	path2.animate(animation, {
		duration: 300,
		delay: 1500,
		easing: 'cubic-bezier(.47,.41,.26,1)',
		fill: 'forwards' 
	});
	path3.animate(animation, {
		duration: 200,
		delay: 1800,
		easing: 'cubic-bezier(.47,.41,.26,1)',
		fill: 'forwards' 
	});
	path4.animate(animation, {
		duration: 1000,
		delay: 2000,
		easing: 'cubic-bezier(.47,.41,.26,1)',
		fill: 'forwards' 
	});

	// Animate title
	let titleElems = [titleWord1, titleWord2, shortDetails, callToAction];
	titleElems.forEach(e => {
		e.style.transform = "translateY(130%) rotate(10deg)";
	})
	anime({
		targets: titleElems,
		rotate: "0",
		translateY: "0%",
		easing: "cubicBezier(0.165, 0.84, 0.44, 1)",
		duration: 900,
		delay: anime.stagger(80, {start: 500})
	});
}

</script>

<div id="content-container" style="padding-top: 23vh" bind:this={homeContainer}>
	<div class="content-wrapper">
		<div class="flex">
			<div class="flex-wrapper first">
			<!--
				<svg id="signature" class="h-signature" x="0px" y="0px" viewBox="0 0 190 136.9">
					<g>
						<path
							bind:this={path1}
							class="path-1"
							style="fill:none;stroke:#ffffff;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
							d="M38.1,51c0,0,4.9-34.4,39.6-37.7c11.1-1.1-11.5,86.2-48.9,87.5c-18.5,0.6,19-69.3,51.7-84.4c21.3-9.8,15.3,26,15.3,26s6.2-9.3,7.9-6.1c1.7,3.1,0.1,5.1,6.9-1.9c1-1.2,13.9,3.3,18.8-1.3c1.4-1.3,6.4,1.3,6.4,1.3"/>
						<path
							bind:this={path2}
							class="path-2"
							style="fill:none;stroke:#ffffff;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
							d="M132.2,48.3l-23.9,78.8"/>
						<path
							bind:this={path3}
							class="path-3"
							style="fill:none;stroke:#ffffff;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
							d="M110.3,55.3c0,0-0.7,11.7-2.8,18s-6.7,20.2-6.9,24.1"/>
						<path
							bind:this={path4}
							class="path-4"
							style="fill:none;stroke:#ffffff;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:miter;stroke-opacity:1;stroke-miterlimit:4;"
							d="M122,74.4c0,0-5.9-8-17.1-6.7c-11.1,1.3-20.2,11.3-21.1,12.6c-0.9,1.3-10,9.6,2.2,15s38.9-7.2,38.9-7.2s17.8-10,18.9-10s-4.6,5.9-4.3,7.2c0.4,1.3,2.8,2,7.2-1.5c1-0.8,17.2-0.8,22.2,1c1.9,0.7,3.5-0.2,5-1.4c1-0.8,9.4,2,9.4,2"/>
					</g>
				</svg>
			-->
				<svg x="0px" y="0px" viewBox="0 0 282 219" fill="none" class="h-signature">
					<path 
						d="M45 81C60.7785 71.3576 75.5908 60.3148 86.7778 45.3333C94.3521 35.19 99.565 14.7718 89.3333 4.27777C85.0998 -0.0643461 79.6214 1.72226 74.6111 3.77777C56.2135 11.3255 39.5728 25.4239 25.3333 39C17.3977 46.566 0.370571 63.8766 7.61111 76.8333C13.4109 87.212 34.1841 82.2532 42.6667 80.2222C56.9765 76.7959 76.3699 70.672 85.6667 57.8889C89.5706 52.521 77.667 68.4872 73.8889 73.9444C56.6828 98.7977 42.5902 125.202 31.7778 153.444C24.1369 173.403 20.0298 195.595 7.66667 213.5C7.11969 214.292 2.42844 219.451 2.05556 215.722C1.55433 210.71 2.52614 205.822 4.44445 201.167C15.9263 173.304 34.5314 146.293 54.4444 123.778C65.5566 111.213 78.0001 99.7916 90.2222 88.3333C95.0421 83.8147 99.755 77.9278 105.111 74C109.845 70.5286 99.9484 84.5737 98 90.1111C95.2086 98.0445 107.308 87.2397 110.222 85.2222C111.119 84.6012 112.978 85.0049 114 84.7778C117.794 83.9347 120.878 80.8694 123.889 78.6111C126.477 76.67 129.109 74.2231 132 72.7778C136.967 70.2944 147.466 66.9629 153 68.5C161.521 70.867 169.531 65.1274 176 60.3333C177.434 59.2709 183.296 52.7379 181.389 57.6111C180.904 58.8514 175.424 66.9495 180.111 65.7778C186.648 64.1435 192.193 58.2913 196.778 53.7778C200.908 49.7119 208.286 43.6774 209.889 37.6667C210.242 36.3417 209.922 35.9225 208.556 36.8333C198.53 43.517 189.054 52.7061 181.444 62C176.318 68.2616 180.08 66.1185 183 62.5555C188.445 55.9132 192.543 47.597 194.667 39.2778C195.872 34.555 194.31 34.8587 191.389 38.2222C189.435 40.4724 186.034 43.7661 185.944 47C185.736 54.4895 197.988 51.4889 201.444 50C207.337 47.4623 212.83 43.3578 217.889 39.4444C219.285 38.3643 219.295 38.4447 218.389 40.0555C217.22 42.1341 215.696 43.5846 214.222 45.2222C212.478 47.1605 213.879 48.7164 210.944 51.4444C198.375 63.1285 186.058 75.0752 173.611 86.8889C154.283 105.234 173.625 86.8172 159 100.611C156.799 102.688 150.012 108.451 152.778 107.222C161.499 103.346 171.283 89.3791 177.222 82.8889C194.956 63.5114 213.91 43.1638 226.389 19.8333C226.981 18.727 234.515 4.63807 228 4.99999C222.171 5.31623 216.962 9.5232 213.111 13.3333C205.22 21.1223 199.183 31.1483 196.444 41.6111"
						stroke="white" 
						stroke-width="3" 
						stroke-linecap="round"
						id="signature"
					/>
				</svg>
			</div>
			
			<div class="flex-wrapper second">
				<div class="title-background-wrapper" style="position: relative; display: flex; justify-content: center; align-items: center;">
					<h1 class = "title" style="z-index: 2; position: relative;">
						<div class="title-mask">
							<div class="word" bind:this={titleWord1}>Gabriele</div>
						</div><br> 
						<div class="title-mask">
							<div class="word" bind:this={titleWord2}>Serafini</div>
						</div>
					</h1>
				</div>
				<div class="occupation mask">
					<p class = "paragraph" bind:this={shortDetails}>
						Creative Web Experience from Italy
					</p>
				</div>
				<div class="wrapper action-mask">
					<div class="action" bind:this={callToAction}>
						<div class="mask">
							{#await loadImage("assets/imgs/scroll_arrow.png") then src}
								<img src="{src}" alt="">
							{/await}
						</div>
						<div>
							scroll
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style lang="sass">

@import "../consts.sass"
@include textStyles()

#content-container
	height: 100vh
	width: 100vw
	padding: 12vh 7vw
	box-sizing: border-box
	position: relative

	.content-wrapper
		position: relative
		height: 100%
		box-sizing: border-box
		z-index: 2

	.flex
		z-index: 2
		width: 95%
		height: 100%
		display: flex
		flex-direction: row
		justify-content: space-between
		position: relative
		box-sizing: border-box

		.flex-wrapper
			position: relative
			height: 100%
			display: flex
			flex-direction: column
			justify-content: center

			&.second
				margin-right: 5vw 
				justify-content: flex-end

			h1
				font-weight: 400
				text-shadow: 0px 5px 10px rgba(0, 0, 0, 0.3)

			.title-mask
				overflow: hidden
				display: inline-flex

			.mask
				overflow: hidden

			.h-signature
				width: 35vh
				margin-left: -6vh

			.occupation
				position: relative
				margin-top: 8vh

			.action-mask
				margin-top: 10vh
				margin-right: 7vw
				display: inline-flex
				overflow: hidden

				.action
					font-size: 2vh
					letter-spacing: 0.5vh
					font-family: $font
					text-transform: uppercase
					color: white
					position: relative
					display: inline-flex
					flex-direction: row
					align-items: center

					.mask
						overflow: hidden
						height: 2vh

						img
							height: 2.3vh
							margin-right: 1.5vh
							animation: scrollArrowLoop 3s ease infinite

@media only screen and (min-width: 1250px)
	.h-signature
		display: block

	.occupation
		width: 100%

	#content-container .flex *
		text-align: left

@media only screen and (max-width: 1250px)
	#content-container .flex *
		text-align: left

	.flex
		justify-content: center !important
		width: 100% !important

		.flex-wrapper 
			&.first
				display: none !important

			&.second
				justify-content: center !important
				margin: 0

	#content-container .flex .bottom
		text-align: left
		left: 5vw

@media only screen and (max-width: 750px)
	.occupation
		width: 70%


#signature
	stroke-dasharray: 2115.357177734375
	stroke-dashoffset: 2115.357177734375
	animation: sign 2s ease-in forwards

@keyframes sign
	to
		stroke-dashoffset: 0
		
@keyframes scrollArrowLoop
	0%
		transform: translateY(-120%)
	
	30%
		transform: translateY(0%)
	
	70%
		transform: translateY(0%)
	
	100%
		transform: translateY(120%)

</style>