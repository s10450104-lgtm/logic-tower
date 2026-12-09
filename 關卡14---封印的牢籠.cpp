/*封印的牢籠 (The Sealed Cage)
構建一個 「有外框」且「內部有交叉 (X)」 的圖形。
這是一個 N * N 的方陣，所有的邊界和對角線都必須是實體。
*/

/*
#include <iostream>

using namespace std;

int main()
{
	int n = 0;
	cout << "請輸入範圍:";
	cin >> n;

	for (int y = 0; y < n; y++)
	{
		for (int x = 0; x < n; x++)
		{
			if (y == 0 || y == n - 1) cout << "*";
			else if (x == 0 || x == n - 1) cout << "*";
			else if (x == y) cout << "*";
			else if ((x + y) == n - 1) cout << "*";
			else cout << " ";
		}
		cout << endl;
	}




	return 0;
}
*/