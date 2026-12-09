/*虛空棋盤 (The Void Chessboard)
為了封印更強大的魔物，你需要施展「空間交錯」魔法。
地面必須呈現黑白相間的格子狀，任何踏錯格子的人都會掉入虛空。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	int cb = 0;//棋盤

	cout << "輸入邊長:(奇數,n>=3)";
	cin >> cb;
	cout << "=========================" << endl;
	

	for (int y = 0; y < cb; y++)
	{
		if (cb < 3)
		{
			cout << "哥們,看不懂字嗎?";
			break;
		}
		for (int x = 0; x < cb; x++)
		{
			if (x == y || (x + y) % 2 == 0) cout << "#";
			else cout << ".";
		}
		cout << endl;
	}


	return 0;
}
*/