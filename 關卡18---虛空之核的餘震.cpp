/*
當你擊碎了「虛空之核」後，殘留的魔力發生了規律的餘震。
這些震波在虛空中形成了一個對稱的幾何印記。
你需要寫出一個咒語，根據震波的強度來描繪這個印記。
*/

/*
#include <iostream>

using namespace std;

int main()
{
	int n = 0;
	
	cout << "請輸入一個奇數:(最小是5)";
	cin >> n;

	if (n % 2 != 0 && n > 4)
	{
		for (int y = 0; y < n; y++)
		{
			for (int x = 0; x < n; x++)
			{
				if (y == 0 || y == n - 1) cout << "*";
				else if (x == 0 || x == n - 1) cout << "*";
				else if (y == (n - 1) / 2 && x == (n - 1) / 2) cout << "*";
				else cout << " ";
			}
			cout << endl;
		}
	}
	else cout << "哥們,不識字阿" << endl;


	return 0;
}
*/