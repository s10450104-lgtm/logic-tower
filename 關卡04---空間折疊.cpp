/*空間折疊 (The Dimension Fold)
你手中的地圖被施了「空間轉置 (Transpose)」魔法。
原本橫向排列的道路，現在變成了縱向排列。
你需要寫一個程式來展示這種空間變換。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>

using namespace std;

int main()
{
	int map[10][10] = {};
	int n = 0;

	cout << "請輸入範圍:";
	cin >> n;

	// 存入
	
	for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) map[x][y] = y * n + x + 1;

	// 存入

	// 輸出
	
	for (int y = 0; y < n; y++)
	{
		for (int x = 0; x < n; x++) cout << setw(3) << map[y][x];
		cout << endl;
	}
	
	//輸出
	return 0;
}
*/