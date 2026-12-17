#include <iostream>
#include <string>
#include <iomanip>

using namespace std;

int main()
{
	int n = 0;
	int map[10][10] = {};
	int counter = 1; //計數器

	cout << "請輸入邊長:";
	cin >> n;

	// 先將數據存進空間（蛇紋填入）
	for (int y = 0; y < n; y++)
	{
		if (y % 2 == 0)
		{
			for (int x = n - 1; x >= 0; x--)
			{
				map[y][x] = counter;
				counter++;
			}
		}
		else
		{
			for (int x = 0; x < n; x++)
			{
				map[y][x] = counter;
				counter++;
			}
		}
	}

	// 再從空間中讀出來（鏡像）
	cout << "=== 鏡像蛇紋 ===" << endl;
	for (int y = 0; y < n; y++)
	{
		for (int x = 0; x < n; x++)
		{
			cout << setw(3) << map[y][x];
		}
		cout << endl;
	}

	return 0;
}
