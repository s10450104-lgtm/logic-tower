/*喚醒水晶核心 (The Crystal Core)
你需要構築一個 「實心的菱形」。
*/

/*
#include  <iostream>

using namespace std;

int main()
{
	int n = 0;
	int center = 0;
	cout << "請輸入範圍:";
	cin >> n;
	center = n / 2;

	for (int y = 0; y < n; y++)
	{
		if (y <= center)
		{
			for (int x = 0; x < center - y; x++) cout << " ";
			for (int x = 0; x < 2 * y + 1; x++) cout << "*";
		}
		if (y > center)
		{
			for (int x = 0; x < y - center; x++) cout << " ";
			for (int x = 0; x < (n - 1 - y) * 2 + 1; x++) cout << "*";
		}
			

		
		cout << endl;
	}


	return 0;
}
*/