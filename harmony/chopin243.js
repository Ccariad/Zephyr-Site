// Harmony 243 · Chopin. The score and artwork run entirely in the listener's browser.
// Salamander Grand Piano by Alexander Holm (CC BY 3.0), trimmed and balanced.
// https://github.com/tambien/Piano/tree/master/audio · https://creativecommons.org/licenses/by/3.0/
const nocturne243=(()=>{
const refs={"robert":{"rows":[[0.038,56.8888889,1.094146,56,1],[0.052,341.3333333,0.422155,63,0],[0.403044,85.3333333,0.512216,44,1],[0.454052,455.1111111,0.197656,68,0],[0.642296,539.3909465,0.197656,66,0],[0.754741,134.8477366,0.390715,48,1],[0.83054,512,0.320886,59,0],[1.120146,56.8888889,2.08821,59,1],[1.181022,910.2222222,1.0267176154546667,74,0],[1.470333,85.3333333,0.49137,47,1],[1.673846,682.6666667,0.373057,52,0],[1.807718,134.8477366,0.467147,51,1],[2.032555,719.1879287,0.258712,56,0],[2.160673,113.7777778,0.750896,55,1],[2.281317,682.6666667,0.228012,60,0],[2.500559,539.3909465,0.210114,62,0],[2.504632,170.6666667,0.456766,47,1],[2.702592,512,0.197736,62,0],[2.84513,134.8477366,0.363337,48,1],[2.892722,539.3909465,0.1884,60,0],[3.073876,512,0.1664,56,0],[3.196356,50.5679012,2.04266,60,1],[3.238151,455.1111111,1.10885502469104,69,0],[3.538861,85.3333333,0.48059,48,1],[3.730975,341.3333333,0.354868,56,0],[3.868843,134.8477366,0.456898,52,1],[4.072194,404.5432099,0.246097,60,0],[4.214055,101.1358025,0.734422,56,1],[4.308826,455.1111111,0.216894,64,0],[4.517379,512,0.199869,66,0],[4.550468,170.6666667,0.446745,48,1],[4.709561,539.3909465,0.188094,66,0],[4.883496,134.8477366,0.355365,49,1],[4.890421,606.8148148,0.179214,64,0],[5.062742,539.3909465,0.1664,60,0],[5.227016,42.6666667,2.280293,60,1],[5.304775,512,0.929055,62,0],[5.609601,64,0.536829,48,1],[5.978199,108,0.510366,52,1],[6.212055,486,0.187333,69,0],[6.363809,85.3333333,0.820366,56,1],[6.380823,512,0.95548,72,0],[6.739589,128,0.499024,48,1],[7.111589,151.7037037,0.396951,49,1],[7.313909,539.3909465,0.262458,69,0],[7.495309,42.6666667,2.043225,61,1],[7.550358,512,0.213272,70,0],[7.742495,455.1111111,0.226877,65,0],[7.837909,64,0.480723,49,1],[7.946888,432,0.259443,60,0],[8.167983,108,0.457026,53,1],[8.180621,512,0.217545,60,0],[8.376607,606.8148148,0.262412,66,0],[8.513291,85.3333333,0.734626,57,1],[8.613015,682.6666667,0.249314,71,0],[8.837622,719.1879287,0.254497,72,0],[8.849798,151.7037037,0.44687,49,1],[9.066898,682.6666667,0.254811,66,0],[9.182918,128,0.355464,50,1],[9.296458,864,0.277585,64,0],[9.526534,67.4238683,1.858911,59,1],[9.593602,539.3909465,0.33576410999999967,79,0],[9.838046,101.1358025,0.437102,47,1],[10.008,682.6666667,0.24274,70,0],[10.138169,170.6666667,0.415555,51,1],[10.237,809.0864198,0.15582,78,0],[10.384,719.1879287,0.13568,69,0],[10.452144,134.8477366,0.667966,55,1],[10.512,682.6666667,0.1537,65,0],[10.657,606.8148148,0.224584,61,0],[10.758116,202.2716049,0.40632,47,1],[10.868872,719.1879287,0.520483,72,0],[11.061009,170.6666667,0.323209,48,1],[11.373445,44.9492455,1.944151,60,1],[11.394,910.2222222,0.32224,81,0],[11.698,1078.781893,0.3604,89,0],[11.699334,67.4238683,0.457276,48,1],[12.013309,113.7777778,0.434734,52,1],[12.038,1024,0.13462,77,0],[12.165,910.2222222,0.1219,76,0],[12.28,809.0864198,0.11448,70,0],[12.341775,89.8984911,0.698795,56,1],[12.388,719.1879287,0.10282,71,0],[12.485,682.6666667,0.09328,65,0],[12.573,606.8148148,0.0901,62,0],[12.658,539.3909465,0.11554,62,0],[12.661868,134.8477366,0.425073,48,1],[12.79487,682.6666667,0.150921,63,0],[12.939986,606.8148148,0.144973,62,0],[12.986733,170.6666667,0.357717,49,1],[13.079383,539.3909465,0.140068,60,0],[13.214065,404.5432099,0.1664,57,0],[13.332526,56.8888889,1.887684,61,1],[13.370856,341.3333333,1.0583414035172272,68,0],[13.648891,85.3333333,0.443912,49,1],[13.84123,455.1111111,0.259142,57,0],[13.95369,134.8477366,0.422029,53,1],[14.090405,539.3909465,0.179713,61,0],[14.263206,512,0.158387,64,0],[14.272556,113.7777778,0.678372,57,1],[14.415501,455.1111111,0.145955,66,0],[14.555842,341.3333333,0.137356,67,0],[14.583295,170.6666667,0.41265,49,1],[14.687915,404.5432099,0.130871,67,0],[14.813753,455.1111111,0.125713,66,0],[14.890907,134.8477366,0.328245,50,1],[14.934631,539.3909465,0.12146,64,0],[15.051419,682.6666667,0.1664,61,0],[15.20821,67.4238683,2.082652,61,1],[15.250274,809.0864198,0.5733246600000013,75,0],[15.55746,101.1358025,0.490054,49,1],[15.789874,910.2222222,0.151762,61,0],[15.893941,170.6666667,0.465897,53,1],[15.930394,809.0864198,0.151762,62,0],[16.070915,719.1879287,0.151762,63,0],[16.211436,809.0864198,0.151762,64,0],[16.245952,134.8477366,0.748886,57,1],[16.37444,719.1879287,0.296752,67,0],[16.58899,202.2716049,0.455543,49,1],[16.664237,682.6666667,0.340791,72,0],[16.928577,170.6666667,0.362364,50,1],[16.997041,606.8148148,0.5572892400000002,83,0],[17.278862,44.9492455,1.908019,62,1],[17.521549,539.3909465,0.147518,68,0],[17.598657,67.4238683,0.448724,50,1],[17.658139,606.8148148,0.147518,69,0],[17.79473,682.6666667,0.147518,70,0],[17.90676,113.7777778,0.426604,54,1],[17.93132,606.8148148,0.147518,71,0],[18.089765,539.3909465,0.455027,71,0],[18.229084,89.8984911,0.685727,58,1],[18.534128,455.1111111,0.2103,64,0],[18.543191,134.8477366,0.417124,50,1],[18.723587,539.3909465,0.482605,63,0],[18.854138,113.7777778,0.331803,51,1],[19.174881,42.6666667,2.460697,67,1],[19.194881,432,0.281135,74,0],[19.439346,455.1111111,0.259634,79,0],[19.450223,64,0.38635,55,1],[19.665115,512,0.236509,81,0],[19.715499,108,0.367305,59,1],[19.870775,682.6666667,0.214873,80,0],[19.993018,85.3333333,0.590408,63,1],[20.057622,606.8148148,0.197813,75,0],[20.229633,539.3909465,0.185493,73,0],[20.263463,151.7037037,0.359142,55,1],[20.390931,512,0.174959,75,0],[20.531187,128,0.285681,56,1],[20.54307,432,0.162797,79,0],[20.684633,512,0.148225,84,0],[20.807346,85.3333333,0.272077,67,1],[20.813524,606.8148148,0.133757,84,0],[20.929835,512,0.122843,80,0],[21.036655,432,0.116644,75,0],[21.082688,64,0.38635,55,1],[21.138084,341.3333333,0.112912,74,0],[21.236269,432,0.108009,79,0],[21.33019,512,0.100195,85,0],[21.347964,108,0.302077,59,1],[21.417316,606.8148148,0.091182,88,0],[21.496605,719.1879287,0.084503,87,0],[21.570086,864,0.082216,84,0],[21.623578,56.8888889,0.661303,69,1],[21.641578,910.2222222,0.08296,82,0],[21.713717,1078.781893,0.083152,85,0],[21.786023,1024,0.080233,90,0],[21.84261,85.3333333,0.307337,57,1],[21.855791,910.2222222,0.074968,93,0],[21.920981,809.0864198,0.07069,93,0],[21.98245,682.6666667,0.070186,89,0],[22.043482,606.8148148,0.073082,84,0],[22.053633,134.8477366,0.246434,61,1],[22.107032,539.3909465,0.076136,83,0],[22.173237,512,0.076166,86,0],[22.239468,432,0.072926,90,0],[22.272881,56.8888889,1.13,89,1],[22.287881,85.3333333,1.13,71,1],[22.302881,113.7777778,1.13,76,1],[22.315881,269.6954733,1.13,73,0],[22.325881,341.3333333,1.13,76,0],[22.337881,455.1111111,1.13,108,0]],"marks":[8,22,39,41,61,71,83,84,87,93,109,121],"end":24.212881468217482,"coda":19.194881147392287},"joaquin":{"rows":[[0.0906,56.8888889,1.4887,54,1],[0.1815,682.6666667,0.2259,60,0],[0.3469,85.3333333,0.3491,44,1],[0.432,719.1879287,0.1745,63,0],[0.6076,113.7777778,0.4312,48,1],[0.6297,910.2222222,0.6622,79,0],[0.85,134.8477366,0.3491,45,1],[1.095,170.6666667,0.4312,49,1],[1.2946,809.0864198,0.1437,73,0],[1.3393,227.5555556,0.3491,44,1],[1.4405,719.1879287,0.1386,70,0],[1.5698,56.8888889,1.4887,54,1],[1.5817,682.6666667,0.1181,67,0],[1.7096,606.8148148,0.1129,64,0],[1.8223,85.3333333,0.3491,44,1],[1.8324,682.6666667,0.1129,67,0],[1.9603,719.1879287,0.1437,71,0],[2.0832,134.8477366,0.4312,48,1],[2.1142,809.0864198,0.154,75,0],[2.2969,682.6666667,0.6314,74,0],[2.3455,170.6666667,0.3491,45,1],[2.608,227.5555556,0.4312,49,1],[2.8873,269.6954733,0.3491,44,1],[3.026,606.8148148,0.1181,61,0],[3.169,96,1.45,60,1],[3.2184,576,0.375,67,0],[3.4187,144,0.34,50,1],[3.6527,486,0.53,69,0],[3.6746,243,0.42,54,1],[3.908,170.6666667,0.34,51,1],[4.1494,192,0.42,55,1],[4.2382,512,0.585,78,0],[4.3842,288,0.34,50,1],[4.6254,85.3333333,1.45,62,1],[4.8693,128,0.34,52,1],[4.8731,606.8148148,0.18,70,0],[5.0691,768,0.275,79,0],[5.1134,151.7037037,0.42,56,1],[5.3627,216,0.34,53,1],[5.3654,682.6666667,0.195,73,0],[5.5826,606.8148148,0.16,68,0],[5.6137,256,0.42,57,1],[5.782,512,0.16,64,0],[5.8923,303.4074074,0.34,52,1],[5.9855,432,0.165,59,0],[6.1696,56.8888889,1.4065,65,1],[6.2448,682.6666667,0.1746,70,0],[6.4222,85.3333333,0.3298,55,1],[6.4608,910.2222222,0.6305,84,0],[6.6785,113.7777778,0.4074,59,1],[6.9069,134.8477366,0.3298,56,1],[7.1222,170.6666667,0.4074,60,1],[7.1426,809.0864198,0.1406,78,0],[7.2764,719.1879287,0.1358,74,0],[7.3454,227.5555556,0.3298,55,1],[7.4102,682.6666667,0.1358,71,0],[7.5441,539.3909465,0.131,66,0],[7.5607,113.7777778,1.4065,65,1],[7.6782,606.8148148,0.1067,68,0],[7.7824,170.6666667,0.3298,55,1],[7.7865,682.6666667,0.1067,74,0],[7.8947,719.1879287,0.1067,76,0],[8.005,269.6954733,0.4074,59,1],[8.0075,809.0864198,0.1164,81,0],[8.1459,682.6666667,0.1358,75,0],[8.2571,170.6666667,0.3298,56,1],[8.3007,539.3909465,0.1406,67,0],[8.4706,455.1111111,0.5044,69,0],[8.509,227.5555556,0.4074,60,1],[8.793,269.6954733,0.3298,55,1],[9.0774,67.4238683,1.508,49,1],[9.1737,269.6954733,0.78,43,1],[9.1808,539.3909465,0.8944,66,0],[9.3537,101.1358025,0.3536,39,1],[9.6188,134.8477366,0.4368,43,1],[9.8831,170.6666667,0.3536,40,1],[10.1383,202.2716049,0.4368,44,1],[10.1455,341.3333333,0.364,46,1],[10.1586,682.6666667,0.364,71,0],[10.379,269.6954733,0.3536,39,1],[10.5692,809.0864198,0.3744,76,0],[10.6221,101.1358025,1.508,49,1],[10.8767,151.7037037,0.3536,39,1],[10.9856,512,0.6656,68,0],[11.1332,202.2716049,0.4368,43,1],[11.3985,256,0.3536,40,1],[11.6595,303.4074074,0.4368,44,1],[11.7474,606.8148148,0.3588,66,0],[11.9247,359.5939643,0.3536,39,1],[12.1929,89.8984911,1.537,52,1],[12.2617,227.5555556,0.795,43,1],[12.2686,455.1111111,0.8692,60,0],[12.467,134.8477366,0.3604,42,1],[12.7468,179.7969822,0.4452,46,1],[13.0102,227.5555556,0.3604,43,1],[13.2419,539.3909465,0.4558,67,0],[13.2669,269.6954733,0.4452,47,1],[13.5216,359.5939643,0.3604,42,1],[13.7469,606.8148148,0.3975,72,0],[13.7854,67.4238683,1.537,52,1],[14.0417,101.1358025,0.3604,42,1],[14.185,341.3333333,0.742,48,1],[14.1874,682.6666667,0.8056,78,0],[14.2965,170.6666667,0.4452,46,1],[14.5717,202.2716049,0.3604,43,1],[14.8365,269.6954733,0.4452,47,1],[15.0936,539.3909465,0.2491,66,0],[15.1075,341.3333333,0.3604,42,1],[15.3716,67.4238683,1.4597,56,1],[15.4208,170.6666667,0.6543,40,1],[15.4338,341.3333333,0.7399,60,0],[15.6293,101.1358025,0.3423,46,1],[15.8842,134.8477366,0.4228,50,1],[16.1302,170.6666667,0.3423,47,1],[16.2811,404.5432099,0.3171,67,0],[16.3814,202.2716049,0.4228,51,1],[16.6155,269.6954733,0.3423,46,1],[16.6526,359.5939643,0.2617,65,0],[16.8597,89.8984911,1.4597,56,1],[16.9693,404.5432099,0.1762,70,0],[17.0959,134.8477366,0.3423,46,1],[17.1542,227.5555556,0.604,44,1],[17.1577,455.1111111,0.6946,77,0],[17.3433,179.7969822,0.4228,50,1],[17.597,227.5555556,0.3423,47,1],[17.8666,269.6954733,0.4228,51,1],[17.9332,539.3909465,0.3775,80,0],[18.1281,359.5939643,0.3423,46,1],[18.3989,75.8518519,1.3533,71,1],[18.4221,606.8148148,0.3267,76,0],[18.6303,113.7777778,0.3173,61,1],[18.7992,719.1879287,0.2007,80,0],[18.8703,151.7037037,0.392,65,1],[19.0242,682.6666667,0.1727,77,0],[19.0971,179.7969822,0.3173,62,1],[19.2188,606.8148148,0.1633,73,0],[19.3245,227.5555556,0.392,66,1],[19.4029,539.3909465,0.1773,70,0],[19.5462,303.4074074,0.3173,61,1],[19.6024,606.8148148,0.1447,74,0],[19.762,682.6666667,0.1213,78,0],[19.7641,85.3333333,1.3533,73,1],[19.8988,719.1879287,0.112,81,0],[19.9948,128,0.3173,63,1],[20.0269,809.0864198,0.112,85,0],[20.1549,910.2222222,0.1353,89,0],[20.2164,151.7037037,0.392,67,1],[20.3128,1078.781893,0.1587,94,0],[20.4515,216,0.3173,64,1],[20.4919,1213.6296296,0.2053,98,0],[20.6954,256,0.392,68,1],[20.7141,1078.781893,0.126,91,0],[20.8653,910.2222222,0.1307,85,0],[20.9438,303.4074074,0.3173,63,1],[21.0266,809.0864198,0.1447,80,0],[21.19,85.3333333,0.849,72,1],[21.1945,42.6666667,1.3678,80,1],[21.2282,512,0.3396,85,0],[21.4512,64,0.3207,70,1],[21.6168,682.6666667,0.1085,87,0],[21.6972,85.3333333,0.3962,74,1],[21.7434,719.1879287,0.1038,89,0],[21.8531,809.0864198,0.1038,92,0],[21.9163,108,0.3207,71,1],[21.9627,910.2222222,0.1179,96,0],[22.0855,1078.781893,0.1226,101,0],[22.1434,151.7037037,0.3962,75,1],[22.2164,1213.6296296,0.1321,103,0],[22.3373,1024,0.4952,77,1],[22.346,864,0.4717,73,1],[22.3553,1365.3333333,0.5094,108,0],[22.359,682.6666667,0.4717,72,1],[22.361,256,0.3207,70,1],[22.5673,113.7777778,0.6132,77,1],[22.5692,56.8888889,1.3678,82,1],[22.8018,85.3333333,0.3207,72,1],[22.895,1213.6296296,0.1038,95,0],[23.0151,1078.781893,0.1132,92,0],[23.0371,113.7777778,0.3962,76,1],[23.1475,910.2222222,0.1132,88,0],[23.2701,134.8477366,0.3207,73,1],[23.2809,809.0864198,0.1179,84,0],[23.4238,682.6666667,0.1462,78,0],[23.5166,170.6666667,0.3962,77,1],[23.5907,455.1111111,0.3868,79,0],[23.7663,227.5555556,0.3207,72,1],[24.0293,113.7777778,1.4693,53,1],[24.1082,682.6666667,0.1824,64,0],[24.2924,170.6666667,0.3445,43,1],[24.335,719.1879287,0.1419,64,0],[24.5132,910.2222222,0.6992,77,0],[24.5705,227.5555556,0.4256,47,1],[24.8043,269.6954733,0.3445,44,1],[25.0421,341.3333333,0.4256,48,1],[25.2452,809.0864198,0.1317,70,0],[25.2841,269.6954733,0.3445,43,1],[25.394,719.1879287,0.1267,66,0],[25.5287,85.3333333,1.4693,53,1],[25.538,682.6666667,0.228,65,0],[25.7697,128,0.3445,43,1],[25.8152,606.8148148,0.1976,61,0],[26.0241,170.6666667,0.4256,47,1],[26.0431,539.3909465,0.3141,60,0],[26.27,216,0.3445,44,1],[26.4016,512,0.2635,57,0],[26.5244,256,0.4256,48,1],[26.7324,432,0.2837,53,0],[26.7954,303.4074074,0.3445,43,1],[27.0685,113.7777778,1.595,45,1],[27.1294,455.1111111,0.638,57,0],[27.3276,170.6666667,0.374,35,1],[27.5815,227.5555556,0.462,39,1],[27.8187,576,0.407,60,0],[27.8273,288,0.374,36,1],[28.0796,341.3333333,0.462,40,1],[28.2586,682.6666667,0.341,62,0],[28.3392,227.5555556,0.374,35,1],[28.5884,56.8888889,1.595,45,1],[28.6532,606.8148148,0.2035,54,0],[28.8604,85.3333333,0.374,35,1],[28.9015,576,0.2475,51,0],[29.1322,113.7777778,0.462,39,1],[29.2035,512,0.209,47,0],[29.4248,144,0.374,36,1],[29.481,113.7777778,1.2925,46,1],[29.4988,170.6666667,1.21,40,1],[29.5049,455.1111111,1.331,49,0],[29.5165,288,1.155,37,1],[29.5342,341.3333333,1.0725,36,1]],"marks":[5,19,27,31,48,67,72,83,91,102,110,122,157,184],"end":31.91,"coda":24.02}},takes=[[0.0,2.6222676,45.969648,49],[2.67226757,2.6222676,45.969648,76],[5.34453515,2.6222676,54.768573,76],[8.01680272,2.6222676,54.768573,49],[10.68907029,2.6222676,54.768573,92],[13.36133787,2.6222676,54.768573,60],[16.03360544,2.6222676,64.992126,60],[18.70587302,2.6222676,77.280171,60],[21.37814059,2.6222676,92.215863,60],[24.05040816,2.6222676,92.210537,49],[26.72267574,2.6222676,92.215863,76],[29.39494331,2.6222676,109.613097,49],[32.06721088,2.6222676,109.619429,76],[34.73947846,2.6222676,130.548588,60],[37.41174603,2.6222676,130.548588,76],[40.08401361,2.6222676,130.548588,39],[42.75628118,2.6222676,130.548588,49],[45.42854875,2.6222676,155.401833,60],[48.10081633,1.8622676,184.261355,49],[50.0130839,1.8622676,184.271998,39],[51.92535147,1.8622676,184.261355,60],[53.83761905,1.8622676,220.101685,49],[55.74988662,1.8622676,220.101685,60],[57.6621542,1.8622676,220.114399,39],[59.57442177,1.8622676,261.398982,76],[61.48668934,1.8622676,261.414082,49],[63.39895692,1.8622676,261.429182,39],[65.31122449,1.8622676,261.398982,60],[67.22349206,1.8622676,311.30675,49],[69.13575964,1.8622676,311.288768,60],[71.04802721,1.8622676,369.268497,76],[72.96029478,1.8622676,369.268497,49],[74.87256236,1.8622676,369.268497,60],[76.78482993,1.8622676,440.228798,92],[78.69709751,1.8622676,440.228798,60],[80.60936508,1.8622676,440.228798,49],[82.52163265,1.8622676,440.228798,108],[84.43390023,1.8622676,440.254227,39],[86.3461678,1.8622676,440.228798,76],[88.25843537,1.8622676,523.916485,76],[90.17070295,1.8622676,523.886223,92],[92.08297052,1.8622676,523.916485,60],[93.9952381,1.8622676,523.916485,49],[95.90750567,1.8622676,523.916485,39],[97.81977324,1.8622676,623.333186,76],[99.73204082,1.8622676,742.171974,76],[101.64430839,1.8622676,742.214845,60],[103.55657596,1.8622676,742.171974,92],[105.46884354,1.8622676,881.933692,92],[107.38111111,1.8622676,881.933692,76],[109.29337868,1.8622676,1050.135454,92]],bank={"keys":["chopin-keys-v1.mp3","576f445ef38a9e4d1293d9178cb4d224b645022d4460262f0ab2a9c6a7e272a9"],"joaquin":["chopin-joaquin-study-iv-2cd1cffb.mp3","2cd1cffb90c0e442f7e0227f537015a0adf7522d430c07775a70559b8f178ad5"],"robert":["chopin-robert-v1.m4a","0000d310e51d7a11f1eb5fe566c3e9df9a946a61f597cff9ee070356b3559b56"]},cache=new Map();
const bound=x=>Math.max(0,Math.min(1,x));
const digit=e=>e.digit??(/^\d$/.test(e.c)?+e.c:null);
const symbol=e=>e.lily243||e.c==='243'?37:digit(e)!=null?27+digit(e):e.source+1;
function type(line){
 for(const k of ['robert','joaquin'])if(line.length===k.length&&line.every((e,i)=>!e.v&&e.dur===4&&e.t===4*i&&symbol(e)===k.toUpperCase().charCodeAt(i)-64))return k;
 return 'keys';
}
async function prepare(line){
 const k=type(line);
 if(!cache.has(k)){
  const pending=(async()=>{
   const [url,sha]=bank[k],r=await fetch('/harmony/'+url);
   if(!r.ok)throw Error('Unable to load Chopin. Tap Play to retry.');
   const bytes=await r.arrayBuffer(),file=new File([bytes],url,{type:k==='robert'?'audio/mp4':'audio/mpeg'});
   if(globalThis.crypto?.subtle){
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
    if(hash!==sha)throw Error('Incomplete piano sound. Tap Play to retry.');
   }
   const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;
   const audio=await new C(2,1,24000).decodeAudioData(bytes);
   if(audio.numberOfChannels!==2||Math.abs(audio.duration-(refs[k]?.end??(takes.at(-1)[0]+takes.at(-1)[1]+.05)))>.14)throw Error('The piano file did not decode correctly.');
   const value={file,channels:[audio.getChannelData(0),audio.getChannelData(1)]};
   cache.set(k,value);return value;
  })();
  cache.set(k,pending);
 }
 try{return await cache.get(k)}catch(err){cache.delete(k);throw err}
}
const lex={"0":[["i","i7","Bb5 Bb4",0,1],["VI","VI","Gb5 Gb4",0,1],["III","i","F5 F4",0,1]],"2":[["V","Vb","C5 B4 C5 Db5 C5 Bb4 A4 C5 Eb5 F5 Gb5 F5 A5",1,2],["i","V","Db5 C5 Bb4 F4 A4 B4 C5 Eb5 Db5 C5 A4 C5 Eb5",5,6]],"3":[["i","i","Bb5 Ab5 Gb5 F5 Eb5 C5 Db5",0,3],["iv","V","Eb5 Db5 C5 Bb4 C5 Eb5 F5",0,3],["III","VI","Ab5 Gb5 F5 Eb5 Db5 Bb4 Db5",0,3]],"5":[["VI","III","F4 Gb4 Ab4 Bb4 Db5 Eb5 F5",0,3],["i","iv","Bb4 Db5 C5 Eb5 Gb5 F5 Eb5",0,3],["III","VI","Db5 F5 Eb5 Gb5 F5 Db5 Bb4",0,3]],"6":[["i","i7","Bb4 Db5 C5 Bb4 F5",0,4],["iv","VI","Eb5 Gb5 F5 Eb5 Bb5",0,4],["III","V","Db5 F5 Eb5 Db5 Ab5",0,4]],"7":[["iv","ii","Eb5 Db5 C5 Bb4 Db5 C5 Bb4 A4",2,3],["i","VI","F5 Eb5 Db5 Bb4 Db5 Eb5 F5 Gb5",0,1],["V","i","C5 Bb4 A4 C5 Eb5 Db5 C5 Bb4",0,1]],"8":[["VI","Vb","Db5 Eb5 Db5 C5 F5 Eb5 Db5 C5 Bb4 A4 C5 Bb4 A4",0,3],["III","V","F5 Ab5 Gb5 F5 Eb5 Db5 C5 Bb4 A4 C5 Eb5 F5 A5",5,6]]},grids={"2":[0.15,6.15],"5":[0.17,3.63,4.52,5.32,6.33],"7":[0.14,3.51,4.32,5.23,8.42,9.84,10.47],"8":[0.11,1.69,2.69,4.29,6.2,7.68,9.09,10.72],"13":[0.12,2.69,3.16,5.63,6.25,6.78,7.34,7.98,8.52,9.18,9.82,10.49,11.18]},basses={"i":["Bb1","F2","Db3","Bb2","F3","Db3"],"i7":["Ab1","F2","Db3","Ab2","F3","Db3"],"V":["F1","C2","A2","F2","C3","Eb3"],"Vb":["F1","C2","A2","F2","Eb3","C3"],"VI":["Gb1","Db2","Bb2","Gb2","Db3","Bb2"],"III":["Db2","Ab2","F3","Db3","Ab3","F3"],"iv":["Eb2","Bb2","Gb3","Eb3","Bb3","Gb3"],"ii":["C2","Gb2","Eb3","C3","Gb3","Eb3"]};
const octave={C:1,Db:256/243,D:9/8,Eb:32/27,E:81/64,F:4/3,Gb:1024/729,G:3/2,Ab:128/81,A:27/16,Bb:16/9,B:243/128};
const pitch=n=>256*octave[n.slice(0,-1)]*2**(+n.slice(-1)-4);
const scale=[3,4,5,6].flatMap(o=>['C','Db','Eb','F','Gb','Ab','Bb'].map(n=>n+o));
function write(line){
 const rows=[],marks=[],ids=line.map(symbol),n=line.length;
 const push=(t,k,d,v,left=0)=>{const x=[t,typeof k==='string'?pitch(k):k,d,Math.round(v),left];rows.push(x);return x};
 const codes=line.map(e=>alphabet[String.fromCharCode(65+e.source)]),counts=line.map(e=>petals[e.k]);
 const contour=ids.reduce((a,v,i)=>a+(v+codes[i]+1)*(i+1)+line[i].t+line[i].v*7,0);
 const intro=['F4 Bb4 Db5 C5','Bb4 Db5 C5','Db5 C5 Bb4','F4 Ab4 Bb4 C5'][(codes[0]+contour)%4].split(' ');
 let t=.052;
 for(const [j,k] of intro.entries()){
  let d=(j===0?.346:j===intro.length-1?.263:.162)*(1+.009*ids[0]);push(t,k,d*1.05,[63,68,66,59][j]);t+=d;
 }
 const roll=(start,end,ch,vol,num=6)=>{
  const notes=basses[ch],step=(end-start)/num;
  for(let j=0;j<num;j++){
   let k=j%6;
   push(start+step*(j+[0,.012,-.013,.007,.001,-.015][k]),notes[j===6?3:k],j?Math.min(step*[1,1.42,1.35,2.17,1.32,1.05][k],end-start-step*j+.03):end-start+.012,vol+[6,-6,-2,2,-6,-5][k],1);
  }
 };
 roll(.038,t,'i',49,3);
 const bars=n*Math.ceil(3/n),seen={};let flow=0;
 for(let i=0;i<bars;i++){
  const j=i%n,e=line[j],id=ids[j],c=codes[j],h=counts[j],prev=codes[(j+n-1)%n],next=codes[(j+1)%n];
  flow+=(c+1)*(j+1)+id+e.t+e.v*3;
  const options=lex[c];let v=(id+prev+next+i+e.v+e.t+e.dur+Number(e.accent))%options.length;
  if(v===seen[c])v=(v+1)%options.length;seen[c]=v;
  const [ch,ch2,phrase,call,answer]=options[v],mel=phrase.split(' ');
  const L=(3.54+.04*h+.013*id+.135*Math.cos(flow)+.055*(e.dur-4))*(1-.15*(i/bars)**3);
  const half=.5+.036*Math.sin(flow),mid=t+half*L,vol=51+2*Math.cos(flow)+7*(i/bars)**3;
  roll(t,mid,ch,vol);roll(mid,t+L,ch2,vol+1);
  const grid=c===5?[.16,2.21,3.14,4.28,6.06,8.25,9.82]:c===8?[.10,2.36,2.92,3.48,5.97,6.76,7.35,7.92,8.51,9.09,9.66,10.34,11.12]:grids[h];
  const ts=grid.map(x=>t+L*((x<6?x/6*half:half+(x-6)/6*(1-half))+.011*Math.sin(x*Math.PI/6+id*.16)));ts.push(t+L+.016);
  const pair=catalog[e.source],base=pitch(mel[call]),amp=e.v?.9:1,main=[];
  for(const [m,k] of mel.entries()){
   const f=m===answer?base*pair.m/pair.n:pitch(k),gap=ts[m+1]-ts[m];
   const vel=(64+5*Math.log2(f/455)+5*Math.cos(m+.13*id)+(m===call||m===answer?10:0)+5*(i/bars)**3)*amp;
   const tone=push(ts[m],f,gap*1.04,vel);main.push(tone);
   if(h===2){
    const responses=[['F5 Gb5 F5 Db5 C5 Db5 C5','F4 Ab4 Bb4 C5 Db5 Eb5 Db5'],['Db5 Eb5 F5 Ab5 Gb5 F5 Eb5 Db5 Ab4','Bb4 Db5 C5 Bb4 F4 Ab4 Bb4 Db5 F5'],['Db5 Eb5 Db5 Bb4 Ab4 Bb4','Db4 Eb4 Gb4 Bb4 Db5 Eb5']];
    const notes=responses[{Bb5:0,F5:1,Gb5:2}[mel[0]]][m].split(' ');
    tone[2]=gap*.52;
    notes.forEach((note,l)=>push(ts[m]+gap*(.23+.68*(l/(notes.length-1))**.78),note,.86*gap/notes.length,52+10*Math.sin(Math.PI*l/notes.length)+4*m));
   }else if(gap>.58&&bars<=18&&scale.includes(k)){
    const d=(m+v)%2?-1:1,steps=gap>.97?[d,0,-d,0]:[d,0];tone[2]=gap*.52;
    steps.forEach((off,r)=>push(ts[m]+gap*(.48+.50*r/steps.length),scale[scale.indexOf(k)+off],gap*.54/steps.length,vel*.83+r));
   }
  }
  if(i<n)marks.push(main[call],main[answer]);t+=L;
 }
 const coda=t;
 const rise=['C5 Db5 C5 Bb4 A4 C5 Eb5 Gb5 F5 Eb5 C5 A4 F4','F5 Gb5 F5 Eb5 C5 Bb4 A4 C5 Eb5 C5 A4 F4','A4 Bb4 C5 F5 Eb5 Db5 C5 A4 C5 Eb5 C5 A4 F4'][contour%3].split(' ');
 const up=['A4 C5 Eb5 Gb5 A5','A4 C5 Eb5 F5 Gb5 A5','A4 Bb4 C5 Eb5 F5 Gb5 A5'][counts.reduce((a,b)=>a+b,0)%3].split(' ');
 const down=['Bb5 Db6 C6 Bb5 F5 Db5 F5 C5 A4','Bb5 C6 Db6 Bb5 Ab5 F5 Db5 C5 A4','Bb5 Db6 C6 Bb5 Ab5 F5 Eb5 Db5 C5 A4'][(flow+ids.at(-1))%3].split(' ');
 const run=rise.concat(up,down),L=.11*run.length+.01*(flow%9),weights=run.map((_,j)=>.71+2*(1-j/run.length)**3+.04*Math.sin(j+flow)),sum=weights.reduce((a,b)=>a+b);
 for(let j=0;j<run.length;j++){
  if(j===rise.length+up.length){roll(coda,t,'Vb',64,9);roll(t,coda+L,'i',68,3)}
  const len=L*weights[j]/sum;push(t,run[j],len*1.1,74+16*j/run.length+5*Math.sin(j*.95)+4*Math.log2(pitch(run[j])/512));t+=len
 }
 ;['Bb1','F2','Bb2','Db4','F4',[0,3,7,8].includes(codes.at(-1))?'Bb4':'F5'].forEach((k,i)=>push(t+[-.03,-.015,0,.013,.023,.035][i],k,1.13,[89,71,76,73,76,108][i],+(i<3)));
 return {rows,marks:marks.map(q=>rows.indexOf(q)),end:t+1.91,coda}
}
function score(keys,cues,idea,stretch){
 const line=seq,key=type(line),data=refs[key]||write(line),factor=stretch*.9*Math.min(1,84/data.end),end=data.end*factor,coda=data.coda*factor;
 // The name's call and answer notes, marked so they can be heard as the melody.
 const named=new Map(key==='keys'?data.marks.map((j,i)=>[data.rows[j],Math.floor(i/2)]):[])
 const events=data.rows.map(row=>{const [t,f,d,velocity,l]=row;return {name:named.has(row),id:named.get(row),time:t*factor,f,d:d*factor,velocity,left:!!l,k:0,level:(velocity/110)**2*(l?.7:1),pan:Math.tanh(Math.log2(f/315))*.17,bright:5200}}).sort((a,b)=>a.time-b.time);
 line.forEach((e,i)=>{
  const [a,b]=data.marks.slice(i*2,i*2+2).map(j=>data.rows[j]),stop=data.rows[data.marks[2*i+2]]?.[0]??data.coda;
  e.time=a[0]*factor;e.len=(stop-a[0])*factor;
  for(const q of cues.filter(q=>q.v===e.v&&q.t===e.t)){
   const r=q.answer?b:a,time=r[0]*factor,level=r[3]/127;
   Object.assign(keys[q.keyIndex],{time,f:r[1],g:level});
   Object.assign(q,{time,downbeat:time,len:Math.max(.04,((q.answer?stop:b[0])-r[0])*factor),level});
  }
 });
 cues.sort((a,b)=>a.time-b.time);
 return {idea,keys,cues,anchors:[],chord:[],stretch,opening:0,lead:0,beat:coda/(2*line.length),frame:'',end,coda,resolution:coda,performance:cues,twoPass:true,events,closingIndex:events.findIndex(e=>e.time>=coda),useMaster:key!=='keys',exactMaster:key!=='keys'&&Math.abs(factor-1)<1e-5,nocturne:{key,factor,finish:events.at(-1).time}};
}
function render(out,rate,plan){
 const {key,factor}=plan.nocturne,src=cache.get(key).channels,n=out.length;
 const channels=[new Float32Array(n),new Float32Array(n)];
 if(key!=='keys'){
  // Reschedule the attacks with overlapping windows when the tempo is changed.
  const hop=600;
  for(let i=0;i<n;i+=hop){
   const j=Math.round(i/factor);
   for(let k=-hop;k<hop;k++){
    if(i+k<0||i+k>=n||j+k<0||j+k>=src[0].length)continue;
    const g=.5+.5*Math.cos(Math.PI*k/hop);
    for(let c=0;c<2;c++)channels[c][i+k]+=src[c][j+k]*g;
   }
  }
 }else{
  const finish=plan.nocturne.finish;
  for(const e of plan.events){
   let best=Infinity,take;
   for(const t of takes){
    const diff=Math.abs(Math.log2(e.f/t[2]))*12+.056*Math.abs(e.velocity-t[3]);
    if(diff<best){best=diff;take=t}
   }
   const [start,duration,pitch]=take,inc=e.f/pitch,at=Math.round(e.time*rate),off=Math.round(start*rate);
   const release=(e.d<.2?.15:e.d<.37?.28:.41)+(e.left?.09:0)+(e.time>finish-.1?.34:0);
   const len=Math.min(n-at,Math.floor((duration*rate-3)/inc),Math.floor(rate*(e.d+release)));
   const g=(e.velocity/90)**1.66*(e.left?(e.f<120?.94:.76):1)*(e.f>785?.93:1)*(e.name?1.5:e.left?.75:.8);
   for(let c=0;c<2;c++){
    const gain=g*Math.sqrt(1+(c?1:-1)*e.pan),buf=src[c],dst=channels[c];
    for(let j=0;j<len;j++){
     const k=off+j*inc,a=Math.floor(k),w=k-a;
     const env=Math.min(1,j/36,(len-j)/340,Math.max(0,1-(j/rate-e.d)/release)**2);
     dst[at+j]+=gain*env*(buf[a]+w*(buf[a+1]-buf[a]));
    }
   }
  }
  let power=0;
  for(let i=0;i<n;i++){
   let t=i/rate,vol=.77+.45*bound(1-(finish-t)/Math.min(finish*.43,12*factor))**1.45;
   for(const x of channels){x[i]*=vol*bound((n-i)/7200);power+=x[i]*x[i]}
  }
  const level=.179/Math.sqrt(Math.max(1e-9,power/(2*n)));
  for(const x of channels)for(let i=0;i<n;i++){const v=x[i]*level;x[i]=Math.abs(v)<.76?v:Math.sign(v)*(.76+.45*Math.tanh((Math.abs(v)-.76)/.45))}
 }
 for(let i=0;i<n;i++)out[i]=(channels[0][i]+channels[1][i])*.5;
 return channels;
}
const pcm=plan=>{const [a,b]=cache.get(plan.nocturne.key).channels;return a.map((x,i)=>(x+b[i])*.5)};
const file=plan=>cache.get(plan.nocturne.key).file;
// Sample the actual piano waveform at 10 ms intervals. Use broad energy for the
// bass, high frequencies for the pen and score onsets for fast ornaments.
function pianoMotion(plan,pcm){
 const finish=plan.nocturne.finish,N=Math.ceil(finish*100),rate=N/finish;
 const energy=new Float64Array(N+1),edge=energy.slice(),melody=edge.slice(),bass=edge.slice();
 let sum=0,bright=0;
 for(let i=1;i<=N;i++){
  let power=0,treble=0;
  const end=Math.min(pcm.length,Math.round(24000*i/rate));
  for(let j=Math.max(1,Math.round(24000*(i-1)/rate));j<end;j++){
   power+=pcm[j]*pcm[j];treble+=(pcm[j]-pcm[j-1])**2
  }
  sum+=energy[i]=Math.sqrt(power);bright+=edge[i]=Math.sqrt(treble)
 }
 for(const e of plan.events){
  const w=e.time>=plan.coda?.046:.069;
  const a=e.left?bass:melody;
  for(let i=Math.max(1,Math.floor(rate*(e.time-3*w)));i<=Math.min(N,rate*(e.time+3*w));i++){
   const dt=(i-.5)/rate-e.time-.019;
   a[i]+=(e.velocity/70)**2*Math.exp(-((dt/w)**2))
  }
 }
 function travel(left){
  const table=new Float64Array(N+1);
  for(let i=1;i<=N;i++){
   let e=0,h=0;
   for(let j=-5;j<=5;j++){
    const k=Math.max(1,Math.min(N,i+j)),weight=(6-Math.abs(j))/36;
    e+=weight*energy[k];h+=weight*edge[k]
   }
   e*=N/(sum||1);h*=N/(bright||1);
   const hit=left?bass[i]+.48*melody[i]:melody[i]+.32*bass[i];
   const force=left?.65*e+.35*h:.35*e+.65*h;
   const speed=.035+.52*force**1.55+1.32*hit;
   table[i]=table[i-1]+(i/rate<plan.events[0].time?0:Math.min(4.8,speed))
  }
  for(let i=0;i<=N;i++)table[i]/=table[N];
  return t=>{
   if(t>=finish)return 1;
   if(t<=0)return 0;
   const x=t*rate,j=Math.floor(x);return table[j]+(x-j)*(table[j+1]-table[j])
  }
 }
 return [travel(false),travel(true)]
}
function draw(svg,plan,letters,paths){
 const {sin,cos,PI,min,max,round}=Math,turn=2*PI;
 const {key,finish,factor}=plan.nocturne;
 const ids=letters.map(symbol),n=ids.length;
 const seed=ids.reduce((s,v,i)=>(s*31+v*(i+1))%65521,17);
 const node=(tag,attrs,parent)=>{
  const el=document.createElementNS(svg.namespaceURI,tag);
  for(const k in attrs)el.setAttribute(k,attrs[k]);
  parent.append(el);return el
 };
 svg.replaceChildren();svg.setAttribute('viewBox','0 0 800 800');
 svg.setAttribute('aria-label','Unfolding Peony · Chopin');
 const paper=node('g',{id:'melody','data-flower':'Unfolding Peony',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},svg);
 const guides=node('g',{id:'roseGuide'},svg);
 const notes=plan.events.filter(e=>e.time<=finish),jobs=[];
 const peak=key==='joaquin'?21*factor:notes.filter(e=>e.time>.43*finish&&e.time<.81*finish)
  .reduce((p,e)=>e.velocity>p.velocity?e:p,{velocity:0,time:.68*finish}).time;
 const snap=t=>notes.reduce((a,e)=>Math.abs(e.time-t)<Math.abs(a-t)?e.time:a,notes[0].time);
 const at=(a,r)=>[400+r*cos(a),400+r*sin(a)*(.957+.025*sin(3*a+seed))];
 function stroke(fn,count,c,w,alpha,a,b,tip=false,bass=false){
  let d='';
  for(let k=0;k<=count;k++){
   const [x,y]=fn(k/count);
   d+=(k?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);
  }
  const el=node('path',{d,stroke:c,'stroke-width':w,opacity:alpha,pathLength:1,style:'visibility:hidden;stroke-dasharray:1 1;stroke-dashoffset:1'},layer);
  const dot=tip?node('circle',{cx:400,cy:400,r:5.4,fill:c,stroke:'#fafcff','stroke-width':1.7,visibility:'hidden'},layer):null;
  jobs.push({a,b,el,dot,bass,length:dot?el.getTotalLength():0,last:-1})
 }
 // Each petal is a curved fan. Its margins, folded lip and veins share
 // the same surface, so the strokes meet even when the name changes.
 let layer=paper;
 const rad=PI/180;
 const petals=[];
 function petal(angle,radius,width,lean,depth,order,front=0){
  const serial=petals.length,i=serial%n,v=ids[i],interval=ids[(i+1)%n]-v;
  const phase=seed*.014+v*.61+serial*2.31;
  const theta=angle*rad+.072*sin(phase)+.003*interval;
  const length=radius*(1+.045*cos(phase*1.7));
  const half=width*(1+.13*sin(phase*2)+.002*interval);
  const curl=lean+.22*sin(phase)+interval*.006;
  const tone=jewel(letters[i]),edge=jewelEdge(letters[i]);
  const root=front?85:65;
  function point(u,t){
   const s=sin(PI*t),rim=t**4,lip=sin(PI*u);
   const fold=(.58*sin(8*u+phase)+.32*cos(13*u-1.4*phase)+.14*sin(24*u+v));
   const spread=.105+.80*sin(2.18*t)+.18*s;
   const x=half*(u*spread+curl*s+.09*fold*s+.12*sin(phase)*rim);
   const y=root+(length-root)*t+rim*(depth*(fold*.53-u*u+.31*lip)+half*.23*u*sin(phase))-
    front*half*.14*s*(1-u*u);
   const a=x*cos(theta)-y*sin(theta),b=x*sin(theta)+y*cos(theta);
   const X=a+.105*b,Y=-b*.91+.062*a-9*t;
   const distance=Math.hypot(X,Y);
   const scale=distance<290?1:(290+38*Math.tanh((distance-290)/38))/distance;
   return [400+scale*X,400+scale*Y]
  }
  const outline=t=>t<.33?point(-1,t/.33):t<.67?point((t-.33)/.17-1,1):point(1,(1-t)/.33);
  const start=order<1?peak*.88*order:order<2?peak*(.88+.18*(order-1)):peak*1.06+(finish-peak*1.06)*.78*(order-2);
  const a=min(finish*.94,snap(start)),span=min(finish-a,(order<1?3.3:order<2?2.9:2.45)*factor);
  petals.push({front,order,paint(){
   layer=node('g',{},paper);
   const mark=(fn,k,c,w,o,l,h,tip=false,bass=false)=>stroke(fn,k,c,w,o,a+span*l,a+span*h,tip,bass);
   mark(outline,180,edge,2.25+.54*sin(phase),1,0,.68,true);
   const shape=layer.firstChild;
   shape.setAttribute('fill','#fafcff');
   if(front)jobs.at(-1).cup=true;
   // A doubled, turning edge along the folded part of the lip.
   mark(t=>point(2*t-1,1-.074*sin(PI*t)**.7*(1+.55*cos(t*10+phase))),90,tone,1.95,.96,.23,.71);
   mark(t=>point(-1+1.45*t,.98-.09*sin(PI*t)),64,edge,.99,.71,.34,.78);
   for(let j=0;j<=34;j++){
    const u=(j-17)/17,pleat=.5+.5*cos(9*u+phase);
    const reach=min(.96,.18+.48*pleat+.21*u*u+.12*sin(j*4+v));
    const sweep=(t)=>point(u+(.06*sin(phase+j*.11))*sin(PI*t),t);
    const delay=.16+.32*(u+1)/2;
    mark(t=>sweep(t*(j%5?reach:.96)),32,j%5?tone:edge,j%5?.91:1.55,.5+.38*pleat,delay,delay+.43,false,true);
    if(j%5===0)mark(t=>point(u*.94+.08*t,reach*(.43+.46*t)),18,edge,.81,.62,.45,.82);
    if(pleat>.4)mark(t=>point(u,.985-t*(.06+.21*pleat)),15,tone,.92,.76,.52+.1*u,.9+.08*u);
    if(j%2===0)mark(t=>point(u*.89+.11*t,.22+.39*pleat+.11*t),12,edge,.65,.42,.61,.97,false,true)
   }
  }})
 }
 // Rear crown, folded side petals, then the foreshortened front cup.
 // The pair of long side sweeps straddles the principal piano swell.
 for(const args of [
  [-34,152,65,-.42,21,0],[12,163,55,.49,26,.04],[54,146,63,-.51,20,.11],
  [-84,157,68,.28,28,.17],[106,154,77,-.3,23,.21],[-130,140,78,.36,19,.28],
  [161,139,80,-.28,20,.34],[29,217,97,-.45,38,.37],[-18,237,102,.43,34,.44],
  [-61,230,101,-.18,43,.51],[78,231,109,.49,32,.56],[-106,226,115,-.32,45,.62],
  [130,206,125,-.48,36,.71],[177,210,133,.36,37,.79],
  [-42,298,130,.42,46,.82],[6,319,116,-.31,41,.91],[49,297,118,-.38,53,.97],
  [-80,323,126,.35,54,1.03],[83,329,137,-.43,50,1.24],
  [-117,304,132,-.19,41,1.5],[119,304,133,.28,42,1.71],
  [158,303,139,-.28,50,1.87],[-160,281,131,.34,43,2.02],
  [-139,196,95,.38,38,2.27,1],[148,204,99,-.52,37,2.5,1],
  [184,171,106,.24,28,2.79,1]
 ])petal(...args);
 petals.sort((a,b)=>a.front-b.front||(a.front?a.order-b.order:b.order-a.order));
 for(const p of petals)p.paint();
 let clocks;
 paths.rosePen={fineFlower:true,list:[{alpha:1}],paint(t){
  if(!clocks&&plan.strength&&typeof melodyPCM!=='undefined'&&melodyPCM)clocks=pianoMotion(plan,melodyPCM);
  const now=clocks?.map(clock=>clock(t));
  for(const job of jobs){
   const {a,b,el,dot,bass}=job;
   let f=t<=a?0:t>=b?1:(t-a)/(b-a);
   if(f>0&&f<1&&clocks){
    const k=+bass,clock=clocks[k],l=clock(a),r=clock(b);
    if(r>l)f=.3*f+.7*bound((now[k]-l)/(r-l))
   }
   if(job.last===f)continue;
   job.last=f;
   if(job.cup)el.style.fillOpacity=String(bound(f*2));
   el.style.visibility=f?'visible':'hidden';
   el.style.strokeDasharray=f===1?'none':'1 1';
   el.style.strokeDashoffset=String(1-f);
   if(dot){
    dot.setAttribute('visibility',f>0&&f<1?'visible':'hidden');
    if(f>0&&f<1){
     const p=el.getPointAtLength(f*job.length);
     dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y)
    }
   }
  }
 }}
}
return {prepare,score,render,draw,file,pcm};
})();
