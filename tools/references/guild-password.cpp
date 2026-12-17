#include <iostream>

using namespace std;

int main()
{
	int n = 0;
	int sum = 0;

	cout << "請輸入一個整數:";
	cin >> n;

	for (int i = 1; i <= n; i++)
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
