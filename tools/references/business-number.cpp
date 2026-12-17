#include <iostream>
#include <iomanip>

using namespace std;

void showBusinessNum(long long n)
{
	if (n == 0)
	{
		cout << "0";
		return;
	}

	bool isNegative = false;

	if (n < 0)
	{
		isNegative = true;
		cout << "(";
		n = -n;
	}

	int count = 0;
	long long parts[20]{ 0 };

	while (n > 0)
	{
		parts[count] = n % 1000;
		n /= 1000;
		count++;
	}

	for (int x = count - 1; x >= 0; x--)
	{
		if (x == count - 1) cout << parts[x];
		else
		{
			cout << ",";
			cout << setfill('0') << setw(3) << parts[x];
		}
	}

	if (isNegative) cout << ")";
}

int main()
{
	long long n;

	while (cin >> n)
	{
		showBusinessNum(n);
		cout << endl;
	}

	return 0;
}
