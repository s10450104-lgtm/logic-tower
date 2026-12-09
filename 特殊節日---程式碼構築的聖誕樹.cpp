/*【程式碼構築的聖誕樹】
在艾爾利亞的中央廣場，我們需要用程式碼「畫」出一棵聖誕樹來慶祝。
請寫一個程式，輸入樹的高度 N，輸出一棵對稱的聖誕樹。
*/

/*
#include <iostream>
#include <string>
#include <thread>
#include <chrono>

using namespace std;

int main()
{
	int N = 0;

	cout << "請輸入聖誕樹高度:";
	cin >> N;

	while (1)
	{
		for (int y = 0; y < N; y++)
		{
			for (int x = 0; x < N - 1 - y; x++) cout << " ";
			for (int x = 0; x < 2 * y + 1; x++) cout << "*";
			cout << endl;
		}
		for (int y = 0; y < 2; y++)
		{
			for (int x = 0; x < N - 1; x++) cout << " ";
			cout << "|";
			cout << endl;
		}
		break;
	}




	return 0;
}
*/