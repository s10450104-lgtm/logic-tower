/*地圖鏡像轉移 (The Mirror Flip)
勇者進入了「鏡之迷宮」，所有的景物都左右反轉了。
你需要練習先將數據「存入空間」，再從空間中「倒著讀取」。
*/

/*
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

	for (int y = 0; y < n; y++)
	{
		if (y % 2 == 0)
		{
			for (int x = n - 1; x >= 0; x--)
			{
				cout << setw(3);
				map[y][x] = counter;
				counter++;
			}
		}
		else
		{
			for (int x = 0; x < n; x++)
			{
				cout << setw(3);
				map[y][x] = counter;
				counter++;
			}
		}
		cout << endl;
	}
	cout << "=== 鏡像蛇紋 ===" << endl;
	for (int y = 0; y < n; y++)
	{
		// 鏡像就是：每一列都「倒著印」
		for (int x = 0; x < n; x++)
		{
			cout << setw(3) << map[y][x]; // 從櫃子裡拿出來印
		}
		cout << endl;
	}

	return 0;
}
*/