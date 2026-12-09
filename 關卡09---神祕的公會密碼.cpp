/*冒險者公會的門鎖需要一個特殊的驗證。
你需要找出在 1 到 N 之間（N 由使用者輸入），所有能被 3 整除但不能被 5 整除 的數字。
*/

/*
#include <iostream>

using namespace std;

int main()
{
	int	n = 0;
	int sum = 0;

	cout << "請輸入一個整數:";
	cin >> n;

	for (int i = 0; i <= n; i++)
	{
		if (i % 3 == 0 && (i % 5) != 0)
		{
			cout << i << " ";
			sum += i;
		}
	}
	cout << endl;
	cout << sum << endl;

	return 0;
}
*/