#include <stdio.h>
#include <iostream>
#include <cmath>
/*
using namespace std;

int days[12] = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };
// days[i-1] = i 月份的天數 

//判斷是否為閏年, 返回 1: 是閏年, 0: 非閏年 
int is29(int y) {

    if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0))
        return(1);    // 閏年
    return(0);        // 平年  	
}

//判斷日期是否合理？ 返回 1: 合理, 0: 不合理
int isDateValid(int y, int m, int d) {

    // 寫你程式
    if (m < 1 || m > 12) return(0);
    days[2 - 1] = (is29(y) ? 29 : 28);
    if (d < 1 || d > days[m - 1]) return(0);
    return(1);

}

//返回日期是該年第幾天
int year_date(int y, int m, int d) {
    // 2026 1 23 <-- 23
    // 2026 2 23 <-- 31 + 23
    // 2026 3 23 <-- 31 + 28 + 23

    // 寫你程式
    days[2 - 1] = (is29(y) ? 29 : 28);
    for (int x = 1; x < m; x++) d += days[x - 1];
    return(d);
}

// 返回兩日期間共有幾天？
int dateSubstraction(int y1, int m1, int d1,   // 舊
    int y2, int m2, int d2) { // 新
    // 2019 2 23 2019 5 23
    /*
                --> year_date(2019 5 23) - year_date(2019 2 23) +1
     */
     // 寫你程式
    //if (y1 == y2) return(year_date(y2, m2, d2) - year_date(y1, m1, d1) + 1);

    // 2019 12 31 2023 02 28
    /*
        y1=2019 --> 365 - year_date(2019 12 31) +1,
        y =2020 --> 366
        y =2021 --> 365
        y =2022 --> 365
        y =2023 --> year_date(2023 02 28)
     */
     // 寫你程式
    /*
    int sum = (is29(y1) + 365) - year_date(y1, m1, d1) + 1;
    for (int x = y1 + 1; x < y2; x++) sum += (is29(x) + 365);
    sum += year_date(y2, m2, d2);
    return(sum);
}

int main()
{
    int y1, m1, d1, y2, m2, d2;

    while (scanf("%d-%d-%d %d-%d-%d", &y1, &m1, &d1, &y2, &m2, &d2) == 6)
        if (!isDateValid(y1, m1, d1) || !isDateValid(y2, m2, d2))
            printf("Invalid date!\n");

        else if ((y1 < y2) || (y1 == y2 && (m1 < m2 || (m1 == m2 && d1 <= d2))))
            printf("%d\n", dateSubstraction(y1, m1, d1, y2, m2, d2));

        else
            printf("%d\n", dateSubstraction(y2, m2, d2, y1, m1, d1));

    return 0;
}
*/