// pastNowAndFuture.cpp
#define _CRT_SECURE_NO_WARNINGS
#include <iostream>
#include <iomanip>

using namespace std;

/*
int days[12] = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };
// days[i-1] = i 月份的天數 

// 判斷是否為閏年
bool is29(int y) {

    // 寫你程式
    if (y % 4 == 0 && y % 100 != 0) return(true);
    if (y % 100 == 0) return(true);
    return(false);
}

// 判斷日期是否有效
int isDateValid(int y, int m, int d) {

    // 寫你程式
    if (m < 1 || m > 12) return(false);
    days[2 - 1] = is29(y) ? 29 : 28;
    if (d < 1 || d > days[m - 1]) return(false);
    return(true);
}

// 返回一年中之第幾日
int date_year(int y, int m, int d) {

    // 寫你程式
    days[2 - 1] = is29(y) ? 29 : 28;
    for (int x = 0; x < m - 1; x++) d += days[x];

    return(d);
}

void show_data(int y, int d) {  // 印出 y 年第 d 天

    // 寫你程式，d 可能是 0 (要特別處理)
    while (d <= 0)
    {
        y--;
        d += is29(y) ? 366 : 365;
    }
    while (d > (is29(y) ? 366 : 365))
    {
        d -= is29(y) ? 366 : 365;
        y++;
    }

    days[2 - 1] = is29(y) ? 29 : 28;
    int m = 1;

    while (d > days[m - 1])
    {
        d -= days[m - 1];
        m++;
    }

    cout << setfill('0');
    cout << setw(4) << y << "-";
    cout << setw(2) << m << "-";
    cout << setw(2) << d << endl;
}

int main()
{
    int year, month, day, move;

    while (scanf("%d-%d-%d %d", &year, &month, &day, &move) != EOF) {
        if (!isDateValid(year, month, day)) {
            cout << "Invalid date!\n";
            continue;
        }

        day = date_year(year, month, day);  // 該年第幾天

        if (move >= 0) {
            for (;;) {
                int dd = (is29(year) ? 366 : 365);
                if (day + move <= dd) { day += move; break; }  // year 第 day 天
                move -= (dd - day);
                year++;
                day = 0;
            }
        }
        else {  // move < 0
            for (;;) {
                if (day + move >= 0) { day += move; break; }  // year 第 day 天
                move += day;
                year--;
                int dd = (is29(year) ? 366 : 365);
                day = dd;
            }
        }

        show_data(year, day);  // 印出 year 年第 day 天
    }

    return 0;
}
*/