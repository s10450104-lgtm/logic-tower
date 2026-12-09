/*
當你踏上第 20 層階梯後，眼前出現了一片平靜的虛空之水。
片水面會反射你留下的數字階梯，形成一個完美的「對稱倒影」。
*/

/*
#include <iostream>
#include <iomanip>

using namespace std;

int main()
{
	int n = 0;

	cout << "輸入一個正奇數:";
	cin >> n;

	if (n > 0 && n % 2 != 0)
	{
		for (int y = 0; y < n; y++)
		{
			if (y <= n / 2) for (int x = 0; x <= y; x++) cout << setw(2) << y + 1;

			else for (int x = n - y - 1; x >= 0; x--) cout << setw(2) << n - y;

			cout << endl;
		}
	}
	else cout << "哥們,不識字啊?" << endl;

	return 0;
}
*/