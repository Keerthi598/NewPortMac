import { Component } from '@angular/core';
import { PopupState } from '../popup-state';
import { DarkModeState } from '../dark-mode-state';

@Component({
  selector: 'app-left-building',
  imports: [],
  templateUrl: './left-building.html',
  styleUrl: './left-building.css'
})
export class LeftBuilding { 
    darkMode: boolean = true;

    constructor(private currState: PopupState, private darkState: DarkModeState) { }

    ngOnInit() {
        this.darkState.darkMode$.subscribe(
            val => {
                if (!val)
                    this.switchToLight();
                else
                    this.switchToDark();
            }
        )
    }

    switchToLight() {
        setTimeout(() => {
            this.darkMode = false;
        }, 2000)
    }

    switchToDark() {
        setTimeout(() => {
            this.darkMode = true;
        }, 2000)
    }
    
    openContact() {
        // console.log("Conmtact OPen");
        this.currState.switchContact();
    }

    openProjects() {
        // console.log("Project Open");
        this.currState.switchProjects();
    }
}

// <svg class="w-max h-full" [class.dark]="darkMode" width="1788" height="3207" viewBox="0 0 1788 3207" fill="none" xmlns="http://www.w3.org/2000/svg">
//             <g id="LeftBuilding" clip-path="url(#clip0_2016_128)">
//                 <g id="Left">
//                     <rect class="transition-color duration-1000 fill-left-left-back-norm dark:fill-left-left-back-dark" id="Back" x="148" y="-13" width="787" height="3230"/>
                    
//                     <g id="Desgin">
//                         <mask id="mask0_2016_128" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="285" y="787" width="547" height="1208">
//                             <g id="Group 6">
//                                 <rect id="Rectangle 87" x="285" y="791" width="11" height="1192" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 88" x="315" y="791" width="11" height="1192" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 90" x="345" y="791" width="11" height="1192" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 91" x="375" y="791" width="11" height="1192" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 89" x="405" y="791" width="11" height="1192" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 106" x="435" y="787" width="11" height="526" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 107" x="831.665" y="790.949" width="11" height="369.665" transform="rotate(89.9384 831.665 790.949)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 108" x="462" y="828" width="11" height="369.665" transform="rotate(-89.9303 462 828)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 109" x="462" y="854" width="11" height="369.665" transform="rotate(-89.9303 462 854)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 110" x="462" y="880" width="11" height="369.665" transform="rotate(-89.9303 462 880)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 111" x="462" y="906" width="11" height="369.665" transform="rotate(-89.9303 462 906)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 112" x="462" y="932" width="11" height="369.665" transform="rotate(-89.9303 462 932)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 113" x="462" y="958" width="11" height="369.665" transform="rotate(-89.9303 462 958)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 114" x="462" y="984" width="11" height="369.665" transform="rotate(-89.9303 462 984)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 115" x="462" y="1010" width="11" height="369.665" transform="rotate(-89.9303 462 1010)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 116" x="462" y="1036" width="11" height="369.665" transform="rotate(-89.9303 462 1036)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 117" x="462" y="1062" width="11" height="369.665" transform="rotate(-89.9303 462 1062)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 118" x="462" y="1088" width="11" height="369.665" transform="rotate(-89.9303 462 1088)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 119" x="462" y="1114" width="11" height="369.665" transform="rotate(-89.9303 462 1114)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 120" x="462" y="1140" width="11" height="369.665" transform="rotate(-89.9303 462 1140)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 121" x="462" y="1166" width="11" height="369.665" transform="rotate(-89.9303 462 1166)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 122" x="462" y="1192" width="11" height="369.665" transform="rotate(-89.9303 462 1192)" fill="#D9D9D9"/>
//                                 <path id="Rectangle 123" d="M463.179 1217.2L462.842 1198.98L554.5 1313.5L537.006 1313.5L463.179 1217.2Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 137" d="M463.065 1246.08L462.728 1227.86L531 1313L515.5 1313L463.065 1246.08Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 138" d="M463.032 1274.93L462.695 1256.7L505 1312.5L490 1312.5L463.032 1274.93Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 139" d="M463.203 1312.5L463.204 1288.5L481.5 1312.5L463.203 1312.5Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 124" d="M475.501 1198.86L490.729 1198.86L582.387 1313.38L564.893 1313.38L475.501 1198.86Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 125" d="M501.305 1198.26L516.534 1198.26L608.192 1312.78L590.698 1312.78L501.305 1198.26Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 126" d="M527.11 1197.65L542.338 1197.65L633.996 1312.18L616.503 1312.18L527.11 1197.65Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 127" d="M552.915 1197.05L568.143 1197.05L659.801 1311.57L642.307 1311.57L552.915 1197.05Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 128" d="M579 1198L594.5 1198L685.606 1310.97L668.112 1310.97L579 1198Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 129" d="M605 1197.5L620.5 1197.5L711.41 1310.37L693.917 1310.37L605 1197.5Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 130" d="M631.5 1197.5L646.5 1197.5L737.215 1309.76L719.722 1309.76L631.5 1197.5Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 131" d="M657.5 1197.5L673 1197.5L763.02 1309.16L745.526 1309.16L657.5 1197.5Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 132" d="M684.501 1197.5L699.5 1197.5L788.825 1308.55L771.331 1308.55L684.501 1197.5Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 133" d="M709.5 1197.5L726 1197.5L814.629 1307.95L797.135 1307.95L709.5 1197.5Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 134" d="M734.5 1197.5L751 1197.5L828.5 1292L828.5 1307.5L734.5 1197.5Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 135" d="M762 1197.63L778.5 1197.63L828.5 1255L828.5 1273.5L762 1197.63Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 136" d="M792 1197.43L808.5 1197.43L829 1216L829 1234.5L792 1197.43Z" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 92" x="435" y="1669" width="11" height="396.41" transform="rotate(-88.9846 435 1669)" fill="#D9D9D9"/>
//                                 <path id="Rectangle 102" d="M435 1641L434.999 1327.04L569.122 1324.5L569.122 1643.38L435 1641Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 103" d="M584.563 1643.34L584.563 1324.5L718.685 1324.5L718.685 1645.72L584.563 1643.34Z" fill="#D9D9D9"/>
//                                 <path id="Rectangle 104" d="M728.224 1646.32L729.5 1325L830.048 1322.5L830.048 1648.12L728.224 1646.32Z" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 93" x="435" y="1705" width="11" height="396.41" transform="rotate(-88.9846 435 1705)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 94" x="435" y="1741" width="11" height="396.41" transform="rotate(-88.9846 435 1741)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 95" x="435" y="1777" width="11" height="396.41" transform="rotate(-88.9846 435 1777)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 96" x="435" y="1813" width="11" height="396.41" transform="rotate(-88.9846 435 1813)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 97" x="435" y="1849" width="11" height="396.41" transform="rotate(-88.9846 435 1849)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 98" x="435" y="1885" width="11" height="396.41" transform="rotate(-88.9846 435 1885)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 99" x="435" y="1921" width="11" height="396.41" transform="rotate(-88.9846 435 1921)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 100" x="435" y="1957" width="11" height="396.41" transform="rotate(-88.9846 435 1957)" fill="#D9D9D9"/>
//                                 <rect id="Rectangle 101" x="435" y="1987" width="11" height="396.41" transform="rotate(-88.9846 435 1987)" fill="#D9D9D9"/>
//                             </g>
//                         </mask>

//                         <g mask="url(#mask0_2016_128)">
//                             <g class="animate-move-a" id="Idkish" filter="url(#filter0_f_2016_128)">
//                                 <ellipse cx="404" cy="1713.5" rx="322" ry="308.5" fill="#C231C9"/>
//                             </g>
//                             <g class="animate-move-b" id="DarkBluish" filter="url(#filter1_f_2016_128)">
//                                 <ellipse cx="812" cy="1650.5" rx="322" ry="308.5" fill="#2E49D3"/>
//                             </g>
//                             <g class="animate-move-c" id="Bluish" filter="url(#filter2_f_2016_128)">
//                                 <ellipse cx="435" cy="1270.5" rx="322" ry="308.5" fill="#8DEDF2"/>
//                             </g>
//                             <g class="animate-move-d" id="Pinkish" filter="url(#filter3_f_2016_128)">
//                                 <path d="M952 1096.5C952 1266.88 807.836 1405 630 1405C452.164 1405 308 1266.88 308 1096.5C308 926.12 452.164 788 630 788C807.836 788 952 926.12 952 1096.5Z" fill="#025067"/>
//                             </g>
//                             <g class="animate-move-shine-line" id="MoveLine" filter="url(#filter4_f_2016_128)">
//                             <rect x="248" y="716" width="28" height="1336" fill="#8DEDF2"/>
//                             </g>
//                         </g>
//                     </g>
//                 </g>

//                 <g id="Right">
//                     <rect class="transition-color duration-1000 fill-left-right-back-norm dark:fill-left-right-back-dark" id="Back_2" x="935" y="-4" width="853" height="3230"/>

//                     <g id="Glass">
//                         <path class="transition-color duration-1000 fill-left-right-glass-norm dark:fill-left-right-glass-dark" id="Glass_2" d="M1016 2101L1719 2049V2564.5L1016 2658V2101Z"/>
//                         <path class="transition-color duration-1000 fill-left-right-glass-pane-norm dark:fill-left-right-glass-pane-dark" id="RightPane" d="M1626 2056L1652 2054V2573.5L1626 2576.5V2056Z"/>
//                         <path class="transition-color duration-1000 fill-left-right-glass-pane-norm dark:fill-left-right-glass-pane-dark" id="LeftPane" d="M1091 2096.04L1117 2094L1117 2644.5L1091 2648V2096.04Z"/>
//                         <path class="fill-left-right-glass-streak-norm"id="StreakA" opacity="0.2" d="M1692.5 2051L1699 2050L1454.5 2600.5L1451.5 2600.5L1692.5 2051Z"/>
//                         <path class="fill-left-right-glass-streak-norm" id="StreakB" opacity="0.2" d="M1719 2116L1719 2122L1513.5 2593L1507 2593L1719 2116Z"/>
//                     </g>

//                     <g id="Group 5">
//                         <g id="WindowCon">
//                             <!-- <rect width="812" height="1336" transform="translate(956 703)" fill="#1E2E44"/> -->
//                             <mask id="mask1_2016_128" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="1018" y="739" width="706" height="1253">
//                             <g id="Group 7">
//                                 <g id="Contact">
//                                     <path id="Contact_2" d="M1018 1599L1724 1585V1954.5L1018 1992V1599Z" fill="#D9D9D9"/>
//                                 </g>
//                                 <g id="Text">
//                                     <path id="ProjectBack" d="M1018 1162.5H1724V1549.8L1018 1565V1162.5Z" fill="#D9D9D9"/>
//                                 </g>
//                                 <g id="Proj">
//                                     <path id="Project_2" d="M1018 739L1724 753.364V1116.5L1018 1122V739Z" fill="#D9D9D9"/>
//                                 </g>
//                             </g>
//                             </mask>
//                             <g mask="url(#mask1_2016_128)">
//                                 <g class="animate-move-a" id="Idkish_2" filter="url(#filter5_f_2016_128)">
//                                     <ellipse cx="1446" cy="1045.5" rx="322" ry="308.5" fill="#C231C9"/>
//                                 </g>
//                                 <g class="animate-move-b" id="DarkBluish_2" filter="url(#filter6_f_2016_128)">
//                                     <ellipse cx="1533" cy="1637.5" rx="322" ry="308.5" fill="#2E49D3"/>
//                                 </g>
//                                 <g class="animate-move-c" id="Bluish_2" filter="url(#filter7_f_2016_128)">
//                                     <ellipse cx="1258" cy="1710.5" rx="322" ry="308.5" fill="#8DEDF2"/>
//                                 </g>
//                                 <g class="animate-move-d" id="Pinkish_2" filter="url(#filter8_f_2016_128)">
//                                     <ellipse cx="1401" cy="1370.5" rx="322" ry="308.5" fill="#025067"/>
//                                 </g>
//                             </g>
//                         </g>

                    
//                         <g class="group cursor-pointer" (click)="openProjects()">
//                             <path class="fill-white opacity-0" id="ProjectHoverTrigger" d="M1018 739L1724 753.364V1116.5L1018 1122V739Z"/>
//                             <g id="ProjectText" filter="url(#filter9_i_2016_128)">
//                                 <path class="fill-black scale-90 transition-all group-hover:scale-100 [transform-origin:75%30%] group-hover:fill-white duration-450" d="M1086.17 1002V909.968H1162.97C1165.78 909.968 1168.34 910.693 1170.65 912.144C1173.04 913.509 1174.91 915.344 1176.28 917.648C1177.65 919.952 1178.33 922.512 1178.33 925.328V952.336C1178.33 955.152 1177.65 957.712 1176.28 960.016C1174.91 962.32 1173.04 964.197 1170.65 965.648C1168.34 967.013 1165.78 967.696 1162.97 967.696H1096.54V1002H1086.17ZM1101.53 957.2H1162.97C1164.33 957.2 1165.49 956.731 1166.42 955.792C1167.45 954.853 1167.96 953.701 1167.96 952.336V925.328C1167.96 923.963 1167.45 922.811 1166.42 921.872C1165.49 920.848 1164.33 920.336 1162.97 920.336H1101.53C1100.16 920.336 1098.97 920.848 1097.94 921.872C1097.01 922.811 1096.54 923.963 1096.54 925.328V952.336C1096.54 953.701 1097.01 954.853 1097.94 955.792C1098.97 956.731 1100.16 957.2 1101.53 957.2ZM1186.91 1002V943.248C1186.91 940.432 1187.59 937.872 1188.95 935.568C1190.4 933.179 1192.28 931.301 1194.59 929.936C1196.98 928.485 1199.58 927.76 1202.39 927.76H1244.12V938.256H1202.39C1201.03 938.256 1199.83 938.768 1198.81 939.792C1197.87 940.731 1197.4 941.883 1197.4 943.248V1002H1186.91ZM1267.14 1002C1264.33 1002 1261.72 1001.32 1259.33 999.952C1257.03 998.501 1255.15 996.624 1253.7 994.32C1252.34 991.931 1251.65 989.328 1251.65 986.512V943.248C1251.65 940.432 1252.34 937.872 1253.7 935.568C1255.15 933.179 1257.03 931.301 1259.33 929.936C1261.72 928.485 1264.33 927.76 1267.14 927.76H1311.69C1314.59 927.76 1317.19 928.485 1319.49 929.936C1321.88 931.301 1323.76 933.179 1325.12 935.568C1326.58 937.872 1327.3 940.432 1327.3 943.248V986.512C1327.3 989.328 1326.58 991.931 1325.12 994.32C1323.76 996.624 1321.88 998.501 1319.49 999.952C1317.19 1001.32 1314.59 1002 1311.69 1002H1267.14ZM1267.14 991.504H1311.69C1313.05 991.504 1314.2 991.035 1315.14 990.096C1316.17 989.072 1316.68 987.877 1316.68 986.512V943.248C1316.68 941.883 1316.17 940.731 1315.14 939.792C1314.2 938.768 1313.05 938.256 1311.69 938.256H1267.14C1265.78 938.256 1264.58 938.768 1263.56 939.792C1262.62 940.731 1262.15 941.883 1262.15 943.248V986.512C1262.15 987.877 1262.62 989.072 1263.56 990.096C1264.58 991.035 1265.78 991.504 1267.14 991.504ZM1309.81 1033.1V1022.48H1341.17C1342.54 1022.48 1343.69 1021.97 1344.63 1020.94C1345.65 1020.01 1346.17 1018.85 1346.17 1017.49V927.76H1356.79V1017.49C1356.79 1020.39 1356.06 1022.99 1354.61 1025.3C1353.25 1027.69 1351.37 1029.56 1348.98 1030.93C1346.68 1032.38 1344.08 1033.1 1341.17 1033.1H1309.81ZM1346.17 913.936V903.44H1356.79V913.936H1346.17ZM1383.89 1002C1381.08 1002 1378.47 1001.32 1376.08 999.952C1373.78 998.501 1371.9 996.624 1370.45 994.32C1369.09 991.931 1368.4 989.328 1368.4 986.512V943.248C1368.4 940.432 1369.09 937.872 1370.45 935.568C1371.9 933.179 1373.78 931.301 1376.08 929.936C1378.47 928.485 1381.08 927.76 1383.89 927.76H1428.44C1431.34 927.76 1433.94 928.485 1436.24 929.936C1438.63 931.301 1440.51 933.179 1441.88 935.568C1443.33 937.872 1444.05 940.432 1444.05 943.248V970.128H1378.9V986.512C1378.9 987.877 1379.37 989.072 1380.31 990.096C1381.33 991.035 1382.53 991.504 1383.89 991.504H1444.05V1002H1383.89ZM1378.9 959.632H1433.43V943.248C1433.43 941.883 1432.92 940.731 1431.89 939.792C1430.95 938.768 1429.8 938.256 1428.44 938.256H1383.89C1382.53 938.256 1381.33 938.768 1380.31 939.792C1379.37 940.731 1378.9 941.883 1378.9 943.248V959.632ZM1470.02 1002C1467.2 1002 1464.6 1001.32 1462.21 999.952C1459.9 998.501 1458.03 996.624 1456.58 994.32C1455.21 991.931 1454.53 989.328 1454.53 986.512V943.248C1454.53 940.432 1455.21 937.872 1456.58 935.568C1458.03 933.179 1459.9 931.301 1462.21 929.936C1464.6 928.485 1467.2 927.76 1470.02 927.76H1529.92V938.256H1470.02C1468.65 938.256 1467.46 938.768 1466.43 939.792C1465.49 940.731 1465.02 941.883 1465.02 943.248V986.512C1465.02 987.877 1465.49 989.072 1466.43 990.096C1467.46 991.035 1468.65 991.504 1470.02 991.504H1530.18V1002H1470.02ZM1556.02 1002C1553.12 1002 1550.48 1001.32 1548.09 999.952C1545.78 998.501 1543.95 996.624 1542.58 994.32C1541.22 991.931 1540.53 989.328 1540.53 986.512V903.44H1551.03V927.76H1583.16V938.256H1551.03V986.512C1551.03 987.877 1551.5 989.072 1552.44 990.096C1553.46 991.035 1554.66 991.504 1556.02 991.504H1583.16V1002H1556.02ZM1607.88 1002C1605.07 1002 1602.46 1001.32 1600.07 999.952C1597.77 998.501 1595.89 996.624 1594.44 994.32C1593.08 991.931 1592.39 989.328 1592.39 986.512V985.488H1602.89V986.512C1602.89 987.877 1603.36 989.072 1604.3 990.096C1605.32 991.035 1606.52 991.504 1607.88 991.504H1652.43C1653.79 991.504 1654.94 991.035 1655.88 990.096C1656.91 989.072 1657.42 987.877 1657.42 986.512V975.12C1657.42 973.755 1656.91 972.603 1655.88 971.664C1654.94 970.64 1653.79 970.128 1652.43 970.128H1607.88C1605.07 970.128 1602.46 969.445 1600.07 968.08C1597.77 966.629 1595.89 964.752 1594.44 962.448C1593.08 960.059 1592.39 957.456 1592.39 954.64V943.248C1592.39 940.432 1593.08 937.872 1594.44 935.568C1595.89 933.179 1597.77 931.301 1600.07 929.936C1602.46 928.485 1605.07 927.76 1607.88 927.76H1652.43C1655.33 927.76 1657.93 928.485 1660.23 929.936C1662.62 931.301 1664.5 933.179 1665.87 935.568C1667.32 937.872 1668.04 940.432 1668.04 943.248V944.272H1657.42V943.248C1657.42 941.883 1656.91 940.731 1655.88 939.792C1654.94 938.768 1653.79 938.256 1652.43 938.256H1607.88C1606.52 938.256 1605.32 938.768 1604.3 939.792C1603.36 940.731 1602.89 941.883 1602.89 943.248V954.64C1602.89 956.005 1603.36 957.2 1604.3 958.224C1605.32 959.163 1606.52 959.632 1607.88 959.632H1652.43C1655.33 959.632 1657.93 960.357 1660.23 961.808C1662.62 963.173 1664.5 965.051 1665.87 967.44C1667.32 969.744 1668.04 972.304 1668.04 975.12V986.512C1668.04 989.328 1667.32 991.931 1665.87 994.32C1664.5 996.624 1662.62 998.501 1660.23 999.952C1657.93 1001.32 1655.33 1002 1652.43 1002H1607.88Z" fill="black"/>
//                             </g>
//                         </g>

//                         <g class="group cursor-pointer" (click)="openContact()">
//                             <path class="fill-white opacity-0" id="ContactHoverTrigger" d="M1018 1599L1724 1585V1954.5L1018 1992V1599Z"/>
//                             <g id="ContactText" filter="url(#filter10_i_2016_128)">
//                                 <path class="fill-black scale-90 transition-all group-hover:scale-100 [transform-origin:75%_55%] group-hover:fill-white duration-450" d="M1123.75 1845.12C1120.93 1845.26 1118.34 1844.72 1115.95 1843.48C1113.65 1842.23 1111.82 1840.49 1110.45 1838.26C1109.09 1835.94 1108.41 1833.38 1108.41 1830.56V1769.12C1108.41 1766.3 1109.09 1763.71 1110.45 1761.33C1111.82 1758.87 1113.65 1756.9 1115.95 1755.41C1118.34 1753.92 1120.93 1753.1 1123.75 1752.96L1200.19 1748.95V1759.32L1123.75 1763.32C1122.38 1763.4 1121.19 1763.97 1120.17 1765.05C1119.23 1766.04 1118.76 1767.21 1118.76 1768.58V1830.02C1118.76 1831.38 1119.23 1832.55 1120.17 1833.53C1121.19 1834.41 1122.38 1834.82 1123.75 1834.75L1200.19 1830.74V1841.11L1123.75 1845.12ZM1228.34 1839.63C1225.53 1839.78 1222.93 1839.24 1220.54 1838C1218.24 1836.66 1216.37 1834.89 1214.92 1832.66C1213.56 1830.34 1212.87 1827.77 1212.87 1824.96V1781.69C1212.87 1778.88 1213.56 1776.28 1214.92 1773.91C1216.37 1771.44 1218.24 1769.46 1220.54 1767.98C1222.93 1766.4 1225.53 1765.54 1228.34 1765.39L1272.82 1763.06C1275.72 1762.91 1278.32 1763.5 1280.62 1764.83C1283.01 1766.07 1284.88 1767.85 1286.25 1770.17C1287.69 1772.4 1288.42 1774.92 1288.42 1777.73V1821C1288.42 1823.81 1287.69 1826.45 1286.25 1828.92C1284.88 1831.3 1283.01 1833.27 1280.62 1834.85C1278.32 1836.33 1275.72 1837.15 1272.82 1837.3L1228.34 1839.63ZM1228.34 1829.14L1272.82 1826.81C1274.19 1826.74 1275.34 1826.21 1276.28 1825.22C1277.3 1824.14 1277.81 1822.92 1277.81 1821.55V1778.29C1277.81 1776.92 1277.3 1775.8 1276.28 1774.91C1275.34 1773.94 1274.19 1773.49 1272.82 1773.56L1228.34 1775.89C1226.98 1775.96 1225.78 1776.54 1224.76 1777.61C1223.82 1778.6 1223.36 1779.78 1223.36 1781.14V1824.41C1223.36 1825.77 1223.82 1826.94 1224.76 1827.92C1225.78 1828.8 1226.98 1829.21 1228.34 1829.14ZM1299.89 1835.88V1761.64L1359.97 1758.5C1362.78 1758.35 1365.34 1758.94 1367.64 1760.27C1370.02 1761.51 1371.9 1763.29 1373.26 1765.61C1374.71 1767.84 1375.43 1770.36 1375.43 1773.17V1831.93L1364.95 1832.47V1773.72C1364.95 1772.36 1364.44 1771.23 1363.42 1770.35C1362.48 1769.37 1361.33 1768.92 1359.97 1768.99L1315.48 1771.32C1314.12 1771.39 1312.93 1771.97 1311.9 1773.05C1310.88 1774.04 1310.37 1775.22 1310.37 1776.58V1835.34L1299.89 1835.88ZM1404.23 1830.42C1401.33 1830.57 1398.69 1830.02 1396.31 1828.78C1394 1827.45 1392.17 1825.67 1390.81 1823.44C1389.45 1821.12 1388.76 1818.56 1388.76 1815.74V1732.67L1399.25 1732.12V1756.44L1431.33 1754.76V1765.25L1399.25 1766.93V1815.19C1399.25 1816.56 1399.71 1817.73 1400.65 1818.7C1401.67 1819.59 1402.87 1819.99 1404.23 1819.92L1431.33 1818.5V1829L1404.23 1830.42ZM1456.53 1827.68C1453.72 1827.82 1451.12 1827.28 1448.73 1826.04C1446.43 1824.71 1444.56 1822.93 1443.11 1820.7C1441.75 1818.38 1441.06 1815.81 1441.06 1813V1786.12L1506 1782.71V1766.33C1506 1764.97 1505.49 1763.84 1504.47 1762.96C1503.53 1761.98 1502.38 1761.53 1501.01 1761.6L1441.06 1764.74V1754.25L1501.01 1751.1C1503.91 1750.95 1506.51 1751.54 1508.81 1752.87C1511.2 1754.11 1513.07 1755.89 1514.44 1758.21C1515.88 1760.44 1516.61 1762.96 1516.61 1765.77V1824.53L1456.53 1827.68ZM1456.53 1817.18L1506 1814.59V1793.21L1451.55 1796.06V1812.45C1451.55 1813.81 1452.01 1814.98 1452.95 1815.96C1453.97 1816.84 1455.17 1817.25 1456.53 1817.18ZM1543.91 1823.1C1541.1 1823.24 1538.5 1822.7 1536.11 1821.46C1533.81 1820.13 1531.94 1818.35 1530.49 1816.12C1529.12 1813.8 1528.44 1811.23 1528.44 1808.42V1765.15C1528.44 1762.34 1529.12 1759.74 1530.49 1757.37C1531.94 1754.9 1533.81 1752.93 1536.11 1751.44C1538.5 1749.87 1541.1 1749 1543.91 1748.86L1603.73 1745.72V1756.22L1543.91 1759.35C1542.54 1759.42 1541.35 1760 1540.33 1761.08C1539.39 1762.06 1538.92 1763.24 1538.92 1764.61V1807.87C1538.92 1809.23 1539.39 1810.4 1540.33 1811.38C1541.35 1812.26 1542.54 1812.67 1543.91 1812.6L1603.99 1809.45V1819.95L1543.91 1823.1ZM1629.8 1818.6C1626.9 1818.75 1624.26 1818.2 1621.87 1816.96C1619.57 1815.63 1617.74 1813.85 1616.37 1811.62C1615.01 1809.3 1614.33 1806.73 1614.33 1803.92V1720.85L1624.81 1720.3V1744.62L1656.9 1742.93V1753.43L1624.81 1755.11V1803.37C1624.81 1804.73 1625.28 1805.9 1626.22 1806.88C1627.24 1807.76 1628.43 1808.17 1629.8 1808.1L1656.9 1806.68V1817.17L1629.8 1818.6Z" fill="black"/>
//                             </g>
//                         </g>
//                     </g>


//                     <g id="Storey2">
//                         <line class="transition-color duration-1000 stroke-right-window-border-norm dark:stroke-right-window-border-dark" id="Border" x1="994.228" y1="564.318" x2="1752.23" y2="622.009" stroke-width="6"/>
//                         <rect id="Window" width="91.6527" height="21.0111" transform="matrix(0.994999 0.0998901 -0.0778836 0.996963 1625.62 565.905)" fill="#7E8483"/>
//                         <rect id="Window_2" width="24.5768" height="21.0111" transform="matrix(0.996825 0.0796287 -0.0575868 0.998341 1496.14 554.341)" fill="#7E8483"/>
//                         <rect id="Window_3" width="24.5768" height="21.0111" transform="matrix(0.995891 0.0905611 -0.0685371 0.997649 1151.27 519.214)" fill="#7E8483"/>
//                     </g>
//                     <g id="Storey1">
//                         <line class="transition-color duration-1000 stroke-right-window-border-norm dark:stroke-right-window-border-dark" id="Border_2" x1="994.228" y1="426.104" x2="1752.23" y2="483.794" stroke-width="6"/>
//                         <rect id="Window_4" width="24.5768" height="21.0111" transform="matrix(0.996825 0.0796287 -0.0575868 0.998341 1658.21 437)" fill="#7E8483"/>
//                         <rect id="Window_5" width="24.5768" height="21.0111" transform="matrix(0.996825 0.0796287 -0.0575868 0.998341 1390.21 404)" fill="#7E8483"/>
//                         <rect id="Window_6" width="24.5768" height="21.0111" transform="matrix(0.995891 0.0905611 -0.0685371 0.997649 1257.44 392)" fill="#7E8483"/>
//                     </g>
//                 </g>
//             </g>
            
//             <defs>
//                 <filter id="filter0_f_2016_128" x="-318" y="1005" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter1_f_2016_128" x="90" y="942" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter2_f_2016_128" x="-287" y="562" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter3_f_2016_128" x="-92" y="388" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter4_f_2016_128" x="238" y="706" width="48" height="1356" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="5" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter5_f_2016_128" x="724" y="337" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter6_f_2016_128" x="811" y="929" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter7_f_2016_128" x="536" y="1002" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter8_f_2016_128" x="679" y="662" width="1444" height="1417" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2016_128"/>
//                 </filter>
//                 <filter id="filter9_i_2016_128" x="1086.17" y="903.44" width="581.874" height="133.664" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
//                 <feOffset dy="4"/>
//                 <feGaussianBlur stdDeviation="2"/>
//                 <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
//                 <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
//                 <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2016_128"/>
//                 </filter>
//                 <filter id="filter10_i_2016_128" x="1108.41" y="1718.61" width="548.487" height="131.305" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
//                 <feFlood flood-opacity="0" result="BackgroundImageFix"/>
//                 <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
//                 <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
//                 <feOffset dy="4"/>
//                 <feGaussianBlur stdDeviation="2"/>
//                 <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
//                 <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
//                 <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2016_128"/>
//                 </filter>
//                 <clipPath id="clip0_2016_128">
//                 <rect width="1788" height="3211" fill="white" transform="translate(0 -4)"/>
//                 </clipPath>
//             </defs>
//         </svg>