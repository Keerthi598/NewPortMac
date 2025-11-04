import { Component } from '@angular/core';
import { DarkModeState } from '../dark-mode-state';

@Component({
    selector: 'app-balcony-bottom',
    imports: [],
    templateUrl: './balcony-bottom.html',
    styleUrl: './balcony-bottom.css'
})
export class BalconyBottom {
    darkMode: boolean = true;
    isTransitioning: boolean = false;
    selectorDark: boolean = true;
    

    constructor(private darkState: DarkModeState) {}

    ngOnInit() {
        this.darkState.darkMode$.subscribe(
            val => {
                if (!val)
                    this.toggleLight();
                else
                    this.toggleDark();
            }
        )
    }

    toggleDark() {
        if (this.isTransitioning)
            return;

        this.isTransitioning = true;
        // this.darkMode = true;
        this.selectorDark = true;
        this.darkState.toggleDarkOn();

        setTimeout(() => {
            this.darkMode = true;
        }, 2000)

        setTimeout(() => {
                    this.isTransitioning = false;
                }, 5000);
    }

    toggleLight() {
        if (this.isTransitioning)
            return;

        this.isTransitioning = true;
        // this.darkMode = false;
        this.selectorDark = false;
        this.darkState.toggleLightOn();  
        
        setTimeout(() => {
            this.darkMode = false;
        }, 2000)

        setTimeout(() => {
                    this.isTransitioning = false;
                }, 5000);
    }
}

// <svg class="w-full h-auto block" width="4510" height="1376" viewBox="0 0 4510 1376" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <g id="BalconyBottom" clip-path="url(#clip0_2010_2)">
//             <path class="transition-color duration-1000 fill-bal-bott-floor-norm dark:fill-bal-bott-floor-dark" id="Floor" d="M0 680L4374 1376H0V680Z"/>
            
//             <path class="transition-color duration-1000 fill-bal-bott-railing-shad-norm dark:fill-bal-bott-railing-shad-dark" id="BottomShad" d="M-26.21 615L4523.41 1348.54L4535.45 1425.21L-14.3092 690.811L-26.21 615Z"/>
//             <path class="transition-color duration-1000 fill-bal-bott-railing-top-norm dark:fill-bal-bott-railing-top-dark" id="BottomBase" d="M-20.8057 532.463L4528.8 1266.15L4535.45 1376.21L-14.2258 641.291L-20.8057 532.463Z"/>

//             <path id="ColGradient" d="M2120.5 879.5L2885 1002.5L2869.38 1093.5L2097.5 980.5L2120.5 879.5Z" fill="url(#paint0_radial_2010_2)"/>
//             <!-- <path id="ColGradient" d="M2120.5 879.5L2885 1002.5L2869.38 1093.5L2095.88 985.5L2120.5 879.5Z" fill="url(#paint0_radial_2010_2)"/> -->

//             <path class="hidden dark:block" id="ColGradientScreen" d="M3015 1028L3809.5 1140.21L3787.5 1214.5L3022 1103L3015 1028Z" fill="url(#paint1_radial_2010_2)"/>
//             <path class="transition-all duration-1000 fill-bal-bott-railing-top-norm dark:fill-bal-bott-railing-top-dark opacity-0" [class.opacity-100]="isTransitioning" id="BottomBaseGradientCover" d="M-20.8057 532.463L4528.8 1266.15L4535.45 1376.21L-14.2258 641.291L-20.8057 532.463Z"/>


//             <g id="Railings">

//                 <g id="P4">
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-base-norm dark:fill-bal-bott-railing-pill-base-dark" id="Base1" d="M4041 1201.92L4096.5 1209L4091 1242.5L4034 1235L4041 1201.92Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-shad-norm dark:fill-bal-bott-railing-pill-shad-dark" id="Shad1" d="M4084 922L4102.5 924.5L4066 1226H4047L4084 922Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-pill-norm dark:fill-bal-bott-railing-pill-pill-dark" id="Pill1" d="M4096.5 923L4115 925L4081.23 1226H4062L4096.5 923Z"/>
//                 </g>
//                 <g id="P3">
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-base-norm dark:fill-bal-bott-railing-pill-base-dark" id="Base1_2" d="M2945 1033.54L3000.5 1041.12L2995 1077L2938 1068.97L2945 1033.54Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-shad-norm dark:fill-bal-bott-railing-pill-shad-dark" id="Shad1_2" d="M2983.5 766H3002L2970 1059.33H2951L2983.5 766Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-pill-norm dark:fill-bal-bott-railing-pill-pill-dark" id="Pill1_2" d="M2996 761L3015 763.5L2985 1059.42H2966L2996 761Z"/>
//                 </g>
//                 <g id="P2">
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-base-norm dark:fill-bal-bott-railing-pill-base-dark" id="Base1_3" d="M1776 838.921L1831.5 846L1826 879.5L1769 872L1776 838.921Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-shad-norm dark:fill-bal-bott-railing-pill-shad-dark" id="Shad1_3" d="M1801 591H1822.5L1801 863H1782L1801 591Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-pill-norm dark:fill-bal-bott-railing-pill-pill-dark" id="Pill1_3" d="M1816 591.086H1837.5L1816 863.086H1797L1816 591.086Z"/>
//                 </g>
//                 <g id="P1">
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-base-norm dark:fill-bal-bott-railing-pill-base-dark" id="Base1_4" d="M540 658.921L595.5 666L590 699.5L533 692L540 658.921Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-shad-norm dark:fill-bal-bott-railing-pill-shad-dark" id="Shad1_4" d="M565 411H586.5L565 683H546L565 411Z"/>
//                     <path class="transition-color duration-1000 fill-bal-bott-railing-pill-pill-norm dark:fill-bal-bott-railing-pill-pill-dark" id="Pill1_4" d="M580 411.086H601.5L580 683.086H561L580 411.086Z"/>
//                 </g>

//                 <path class="transition-color duration-1000 fill-bal-bott-railing-shad-norm dark:fill-bal-bott-railing-shad-dark" id="Shad" d="M0 296L4510 933V1033.5L0 382V296Z"/>
//                 <!-- <path class="transition-color duration-1000 fill-bal-bott-railing-shad-norm dark:fill-bal-bott-railing-shad-dark" id="RailingTopShad" d="M0 250L4510 887V987.5L0 336V250Z"/> -->
//                 <path class="transition-color duration-1000 fill-bal-bott-railing-top-norm dark:fill-bal-bott-railing-top-dark" id="RailingTopBase" d="M0 250L4510 887V987.5L0 336V250Z"/>

//                 <path class="hidden dark:block" id="ColGradientScreen_2" d="M2982.5 671.5L3777 783.712L3755 858L2989.5 746.5L2982.5 671.5Z" fill="url(#paint2_radial_2010_2)"/>
//                 <path id="ColGradient_2" d="M1993.5 533L2764 644L2751.5 731L1978.5 621.5L1993.5 533Z" fill="url(#paint3_radial_2010_2)"/>
//                 <!-- <path id="ColGradient_2" d="M1993.5 533L2764 644L2751.5 731L1978 623L1993.5 533Z" fill="url(#paint3_radial_2010_2)"/> -->

//                 <path class="transition-all opacity-0 duration-1000 fill-bal-bott-railing-top-norm dark:fill-bal-bott-railing-top-dark" [class.opacity-100]="isTransitioning" id="RailingTopGradCover" d="M0 250L4510 887V987.5L0 336V250Z"/>
//             </g>
            
//             <!-- <g id="Prop" clip-path="url(#clip1_2010_2)">
//                 <path class="transition-color duration-1000 fill-bal-bott-prop-out-norm dark:fill-bal-bott-prop-out-dark" id="Outer" d="M369 144H1220.51L1718 640.5V1376H369V144Z"/>

//                 <g id="Act" filter="url(#filter0_d_2010_2)">
//                     <path d="M425 201H1200.13L1653 674.529V1376H425V201Z" fill="url(#paint4_radial_2010_2)"/>
//                 </g>
//                 <path id="ActCover" class="transition-all opacity-0 duration-1000 fill-[#685D66] dark:fill-[#0A0D16] " [class.opacity-100]="isTransitioning" d="M425 201H1200.13L1653 674.529V1376H425V201Z"/>


//                 <g class="[pointer-events:visiblePainted]" id="ModeSwitch">
//                     <rect id="Rectangle 157" x="486" y="235" width="605" height="204" rx="89" stroke="#349097" stroke-width="8"/>
                    
//                     <g class="cursor-pointer group" (click)="toggleDark()" id="Night">
//                         <circle id="Base" cx="904.5" cy="335.5" r="64.5" fill="#FF7CF8"/>
//                         <circle class="group-hover:opacity-0 transition-opacity duration-1000 ease-in-out" id="Cover" [class.opacity-0]="selectorDark" cx="904.5" cy="335.5" r="44.5" fill="#5E545B"/>
//                     </g>

//                     <g class="cursor-pointer group" (click)="toggleLight()" id="Day">
//                         <circle id="Base_2" cx="673.5" cy="335.5" r="64.5" fill="#F4D0A9"/>
//                         <rect id="315Deg" x="735.217" y="399.694" width="15.8626" height="10.575" rx="5.28752" transform="rotate(-135 735.217 399.694)" fill="#F4D0A9"/>
//                         <rect id="270Deg" x="669" y="405" width="10.575" height="15.8626" rx="5.28752" fill="#F4D0A9"/>
//                         <rect id="225Deg" x="602" y="392.216" width="15.8626" height="10.575" rx="5.28752" transform="rotate(-45 602 392.216)" fill="#F4D0A9"/>
//                         <rect id="180Deg" x="588" y="331" width="15.8626" height="10.575" rx="5.28752" fill="#F4D0A9"/>
//                         <rect id="135Deg" x="611.217" y="293.694" width="15.8626" height="10.575" rx="5.28752" transform="rotate(-135 611.217 293.694)" fill="#F4D0A9"/>
//                         <rect id="90Deg" x="669" y="250" width="10.575" height="15.8626" rx="5.28752" fill="#F4D0A9"/>
//                         <rect id="45Deg" x="724" y="286.216" width="15.8626" height="10.575" rx="5.28752" transform="rotate(-45 724 286.216)" fill="#F4D0A9"/>
//                         <rect id="0Deg" x="743" y="331" width="15.8626" height="10.575" rx="5.28752" fill="#F4D0A9"/>
//                         <circle class="group-hover:opacity-0 opacity-0 transition-opacity duration-1000 ease-in-out" id="Cover_2" [class.opacity-100]="selectorDark" cx="673.5" cy="335.5" r="44.5" fill="#090C15"/>
//                         </g>
//                 </g>
//             </g> -->
//         </g>

//         <defs>
//             <filter id="filter0_d_2010_2" x="421" y="201" width="1236" height="1183" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
//                 <feOffset dy="4"/>
//                 <feGaussianBlur stdDeviation="2"/>
//                 <feComposite in2="hardAlpha" operator="out"/>
//                 <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
//                 <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2010_2"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2010_2" result="shape"/>
//             </filter>
            
//             <radialGradient id="paint0_radial_2010_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(2490 956) rotate(8.03823) scale(396.9 58.0903)">
//                 <!-- <stop stop-color="#675386"/>
//                 <stop offset="1" stop-color="#1B2133"/> -->

//                 <stop [style.stop-color]="darkMode? '#675386' : '#FCEBD5'"/>
//                 <stop offset="1" [style.stop-color]="darkMode? '#1B2133' : '#A7A29E'"/>
//             </radialGradient>
            
//             <radialGradient id="paint1_radial_2010_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(3416.5 1099.1) rotate(7.96494) scale(255.464 46.8938)">
//                 <stop stop-color="#314C5C"/>
//                 <stop offset="1" stop-color="#1B2133"/>
//             </radialGradient>
            
//             <radialGradient id="paint2_radial_2010_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(3384 742.601) rotate(7.96494) scale(255.464 46.8938)">
//                 <stop stop-color="#477785"/>
//                 <stop offset="0.0519617" stop-color="#314C5C"/>
//                 <stop offset="1" stop-color="#1B2133"/>
//             </radialGradient>
            
//             <radialGradient id="paint3_radial_2010_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(2371 600) rotate(8.03823) scale(396.9 58.0903)">
//                 <stop [style.stop-color]="darkMode? '#675386' : '#FCEBD5'"/>
//                 <stop offset="1" [style.stop-color]="darkMode? '#1B2133' : '#A7A29E'"/>
//             </radialGradient>
            
//             <radialGradient id="paint4_radial_2010_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1631.5 230) rotate(135.862) scale(1668.61 1743.87)">
//                 <stop [style.stop-color]="darkMode? '#30243F' : '#775F77'"/>
//                 <stop offset="0.244316" [style.stop-color]="darkMode? '#0A0D16' : '#685D66'"/>
//                 <stop offset="1" [style.stop-color]="darkMode? '#0A0D16' : '#3D3838'"/>
//             </radialGradient>
            
//             <clipPath id="clip0_2010_2">
//                 <rect width="4510" height="1376" fill="white"/>
//             </clipPath>
            
//             <clipPath id="clip1_2010_2">
//                 <rect width="1718" height="1377" fill="white" transform="translate(0 -1)"/>
//             </clipPath>
//         </defs>
//     </svg>