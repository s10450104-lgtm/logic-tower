/*
虛空的魔力向中心收縮，形成了一個「置中對稱」的沙漏。
*/

/*
#include <iostream>
#include <iomanip>

using namespace std;

int main()
{
	int n = 0;
	
	cout << "請輸入一個正奇數:(最小為3)";
	cin >> n;

	if (n >= 3 && n % 2 != 0)
	{
		for (int y = 0; y < n; y++)
		{
			if (y <= n / 2)
			{
				for (int x = 0; x < y; x++) cout << setw(2) << " ";
				for (int x = 0; x < n - 2 * y; x++) cout << setw(2) << y + 1;				
			}
			else
			{
				for (int x = 0; x < n - y - 1; x++) cout << setw(2) << " ";
				for (int x = 0; x < 2 * y - n + 2; x++) cout << setw(2) << n - y;
			}
			cout << endl;
		}
	}
	else cout << "哥們,不識字呢?" << endl;

	return 0;
}
*/