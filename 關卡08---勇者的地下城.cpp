/*勇者的地下城 (2D 地圖)
【目標：理解 map[y][x] 座標系統 與 雙層迴圈】
你來到了一個 5x5 的地下迷宮。

0 是地板

1 是牆壁

9 是勇者 (Player)

請把這個迷宮「畫」出來，讓它看起來像一張地圖。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	// 1.宣告地圖
	int map[5][5] = 
	{
		{1,1,1,1,1},
		{1,0,0,0,1},
		{1,0,9,0,1}, // 9是主角
		{1,0,0,0,1},
		{1,1,1,1,1}
	};

	cout << "= = = 地下城1F = = =" << endl;

	// 2.繪製地圖(雙層迴圈)
	// 外層迴圈:負責切換[列](y軸,從0到4)

	for (int y = 0; y < 5; y++)
	{

		// 內層迴圈:負責印出這一列的每一[格](x軸,從0到4)
		for (int x = 0; x < 5; x++)
		{
			// 讀取地圖資料
			int tile = map[y][x];

			// 3.翻譯符號
			if (tile == 1) cout << "■"; // 牆壁
			else if (tile == 0) cout << "."; // 地板
			else if (tile == 9) cout << "P"; // 主角	
		}
		//
		cout << endl;
	}
	return 0;
}
*/