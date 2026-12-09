/*煉金術師的庫存盤點
【目標：練習 陣列搜尋與計數 (if in for)】
煉金術師的架子上有 5 個瓶子。 有些是 紅色藥水 (代號 1)，有些是 藍色藥水 (代號 2)，有些是 空瓶子 (代號 0)。 
請幫他算出：紅色藥水有幾瓶？空瓶子有幾個？
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	int shelf[5] = { 1,0,2,1,0 }; // 架子上的五瓶藥水
	int rp = 0;// 紅瓶計數
	int np = 0;// 空瓶計數
	int bp = 0;// 藍瓶計數

	for (int i = 0; i < 5; i++)
	{
		if (shelf[i] == 1) rp++;
		else if (shelf[i] == 0) np++;
		else bp++;
	}
	cout << "紅瓶有" << rp << "瓶" << "空瓶有" << np << "瓶" << endl;

	return 0;
}
*/