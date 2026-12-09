/*皇家建築師
【目標：練習 巢狀迴圈 (Nested Loops) 與 邊界判斷】
國王想要蓋一座 5x5 的城牆，但是國庫缺錢，只能蓋 「空心的」 (只有四周有牆，中間是空的)。
請用程式碼「畫」出這個方框。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	int wall = 1;

	for (int y = 0; y < 5; y++)
	{
		for (int x = 0; x < 5; x++)
		{
			if (x == 0 || x == 4) cout << "■";
			else if (y == 0 || y == 4) cout << "■";
			else cout << ".";
		}
		cout << endl;
	}
	

	return 0;
}
*/