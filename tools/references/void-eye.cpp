#include <iostream>
#include <cstdlib>

using namespace std;

int main()
{
	int star = 0;
	int sum = 0;

	cout << "請輸入水晶大小:(奇數,不能低於3)";
	if (!(cin >> star)) return 0;
	cout << "=================================" << endl;

	if (star < 3 || star % 2 == 0)
	{
		cout << "哥們,看不懂字嗎?" << endl;
		return 0;
	}

	sum = (star - 1) / 2;

	for (int y = 0; y < star; y++)
	{
		for (int x = 0; x < star; x++)
		{
			if (abs(x - sum) + abs(y - sum) == sum) cout << "#";
			else cout << " ";
		}
		cout << endl;
	}

	return 0;
}
