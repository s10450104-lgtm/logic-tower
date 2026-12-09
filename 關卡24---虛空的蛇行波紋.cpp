/*
羅盤的魔力發生了扭曲，數字不再只是單向垂直，而是像蛇一樣在每一行變換方向。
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
			if (y % 2 == 0) for (int x = 0; x < n; x++) cout << setw(3) << y * n + x + 1;
			else for (int x = 0; x < n; x++) cout << setw(3) << (y + 1) * n - x;
			cout << endl;
		}
	}
	else cout << "哥們,不識字?" << endl;


	return 0;
}
*/