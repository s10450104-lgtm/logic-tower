/*星際商人不使用千進位，他們習慣用 「百進位（每 2 個數字切一刀）」。
他們不用逗號，而是用 「破折號 -」 來連接。
最特別的是，如果是「欠款（負數）」，他們規定要用 「方括號 [ ]」 把整個條碼包起來。
*/

/*
#include <iostream>
#include <iomanip>

using namespace std;

void alienBracode(long long n)
{
	if (n == 0)
	{
		cout << n;
		return;
	}

	bool isNegative = false;

	if (n < 0)
	{
		isNegative = true;
		cout << "[";
		n = -n;
	}

	int count = 0;
	long long num[20]{ 0 };

	while (n > 0)
	{
		num[count] = n % 100;
		n /= 100;
		count++;
	}

	
	for (int x = count - 1; x >= 0; x--)
	{
		if (x == count - 1) cout << num[x];
		else
		{
			cout << "-";
			cout << setfill('0') << setw(2) << num[x];
		}
	}

	if (isNegative == true) cout << "]";
}

int main()
{
	long long n;
	while (cin >> n)
	{
		alienBracode(n);
		cout << endl;
	}
	return 0;
}
*/