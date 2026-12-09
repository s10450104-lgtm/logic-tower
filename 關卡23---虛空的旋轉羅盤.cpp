/*
虛空的魔力不再只是上下堆疊，而是開始「橫向旋轉」。
這道羅盤印記的數字是由上往下、由左往右垂直填滿的。
*/

/*
#include <iostream>
#include <iomanip>

using namespace std;

int main()
{
	int n = 0;

	cout << "輸入一個正整數:";
	cin >> n;

	if (n >= 0)
	{
		for (int y = 0; y < n; y++)
		{
			for (int x = 0; x < n; x++) cout << setw(3) << (y + 1) + n * x;
			cout << endl;
		}
	}
	else cout << "哥們,不識字?" << endl;


	return 0;
}
*/