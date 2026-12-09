#include <iostream>
#include <iomanip>

using namespace std;

/*
int days[12] = { 31,28,31,30,31,30,31,31,30,31,30,31 };

bool is29(int y)
{
	return(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
}
int getMonthDays(int y, int m)
{
	days[2 - 1] = is29(y) ? 29 : 28;
	return(days[m - 1]);
}
int getFirstDay(int y, int m)
{
	int day = 3;

	if (y >= 2020) for (int x = 2020; x < y; x++) day += is29(x) + 365;
	else for (int x = 2019; x >= y; x--) day -= is29(x) + 365;

	days[2 - 1] = is29(y) ? 29 : 28;
	for (int x = 0; x < m - 1; x++) day += days[x];

	day %= 7;
	if (day < 0) day += 7;

	return(day);
}
int main()
{
	int y, m, d;
	char dash;
	string monthNames[] =
	{ "",
	  "January","February","March",
	  "April","May","June",
	  "July","August","September",
	  "October","November","December"
	};

	bool firstCalendar = true;

	while (cin >> y >> dash >> m)
	{
		if (!firstCalendar) cout << endl;

		int start = getFirstDay(y, m);

		cout << monthNames[m] << ", " << y << endl;
		cout << "Sun Mon Tue Wed Thr Fri Sat" << endl;

		for (int x = 0; x < start; x++) cout << "    ";

		int totalDays = getMonthDays(y, m);
		int currenPos = start;

		for (int x = 1; x <= totalDays; x++)
		{
			cout << setw(3) << x;
			currenPos++;

			if (currenPos == 7 || x == totalDays)
			{
				cout << endl;
				currenPos = 0;
			}
			else cout << " ";
		}
		firstCalendar = false;
	}
	return 0;
}
*/