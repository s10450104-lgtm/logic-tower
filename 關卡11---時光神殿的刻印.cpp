/*勇者來到了一座古老的時光神殿。
神殿的門上刻著神秘的機關，要求你精確算出兩個神聖日期之間相隔的天數。
為了守護神殿，你需要撰寫多個小型咒語（函數）來共同維持時間的流動。
*/
 
/*
#include <iostream>
#include <cmath>
using namespace std;

bool isLeapYear(int y)
{
	if (y % 4 == 0 && y % 100 != 0) return(true);
	if (y % 400 == 0) return(true);
	return(false);
}

int year_date(int y, int m, int d)
{
	int days[12]{ 31,28,31,30,31,30,31,31,30,31,30,31 };
	int sum = 0;

	days[2 - 1] = isLeapYear(y) ? 29 : 28;
	for (int x = 0; x < m - 1; x++) sum += days[x];
	sum += d;
	return(sum);
}
bool isDateValid(int y, int m, int d)
{
	int days[12]{ 31,28,31,30,31,30,31,31,30,31,30,31 };

	if (m < 1 || m > 12) return(false);
	days[2 - 1] = isLeapYear(y) ? 29 : 28;
	if (d < 1 || d > days[m - 1]) return(false);
	return(true);
}
int dateSubtraction(int y1, int m1, int d1, int y2, int m2, int d2)
{
	if (y1 == y2) return(year_date(y2, m2, d2) - year_date(y1, m1, d1) + 1);
	
	int sum = (isLeapYear(y1) ? 366 : 365) - year_date(y1, m1, d1) + 1;
	for (int x = y1 + 1; x < y2; x++) sum += (isLeapYear(x) + 365);
	sum += year_date(y2, m2, d2);
	return(sum);
}
int main()
{
	int y1 = 0, m1 = 0, d1 = 0,y2 = 0,m2 = 0,d2 = 0;
	cout << "請依序輸入年月日:";
	cin >> y1 >> m1 >> d1 >> y2 >> m2 >> d2;

	if (!isDateValid(y1, m1, d1) || !isDateValid(y2, m2, d2))
	{
		cout << "日期有誤,請重新輸入!!" << endl;
		return 0;
	}
	
	if (y1 < y2 || (y1 == y2 && m1 < m2) || (y1 == y2 && m1 == m2 && d1 <= d2)) {
		// 順序正確，直接算
		cout << "總共是 " << dateSubtraction(y1, m1, d1, y2, m2, d2) << " 天" << endl;
	}
	else {
		// 順序反了，把第二組日期當作起點丟進去
		cout << "總共是 " << dateSubtraction(y2, m2, d2, y1, m1, d1) << " 天" << endl;
	}

	return 0;
}
*/