#include <iostream>

using namespace std;

int main()
{
	int n = 0;

	cout << "請輸入魔法寬度:";
	if (!(cin >> n)) return 0;

	for (int y = 0; y < n; y++)
	{
		for (int x = 0; x < n; x++)
		{
			if (x == y || x + y == n - 1) cout << "*";
			else cout << " ";
		}
		cout << endl;
	}

	return 0;
}
