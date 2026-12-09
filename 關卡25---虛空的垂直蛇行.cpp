/*
虛空的能量發生了偏移，這次數字是垂直地蛇行排列。
比水平蛇行更考驗你對「列 (y)」與「行 (x)」座標轉換的直覺。
*/

/*
#include <iostream>
#include <iomanip>

using namespace std;

int main()
{
	int n = 0;
	
	cout << "請輸入一個正整數:";
	cin >> n;

	if (n >= 0)
	{
		for (int y = 0; y < n; y++)
		{
			for (int x = 0; x < n; x++)
			{
				if (x % 2 == 0) cout << setw(3) << x * n + y + 1;
				else cout << setw(3) << (x + 1) * n - y;
			}
			cout << endl;
		}
	}
	else cout << "不識字嗎?" << endl;

	return 0;
}
*/