/*隱藏的寶藏座標 (The Hidden Coordinates)
你在變聲擴音器的旁邊發現了一張古老的藏寶圖。
但是這張圖被施了魔法，上面寫滿了亂碼：Room305Key9。
旁邊有一行小字提示：「寶藏的座標，就是所有數字的總和。」
寫一個程式，讓使用者輸入一串亂碼，你要把裡面 「所有的數字」 抓出來，並算出它們的 「總和」。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	char word[100]{};
	int temp;
	int sum;

	while (1)
	{

		cout << "請輸入亂碼:";
		cin >> word;
		cout << endl;

		temp = 0;
		sum = 0;


		while (word[temp] != '\0') temp++;

		for (int i = 0; i < temp; i++) if (word[i] >= '0' && word[i] <= '9') sum += (word[i] - '0');
		
		cout << sum << endl;
		
		break;
	}
	

	return 0;
}
*/