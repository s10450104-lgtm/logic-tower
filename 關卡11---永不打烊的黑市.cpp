/*【永不打烊的黑市】(The Infinite Shop)
我們要寫一個 互動式商店系統。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>
#include <cstdlib> 
#include <ctime>   

using namespace std;

int main()
{
	int cash = 4540;
	int choice = 0;

	while (1)
	{
		cout << "你現在有" << cash << "元" << endl;
		cout << "你想購買什麼?" << endl;
		cout << "(1) 藥水 100元,(2)聖劍 2000元,(3) 離開" << endl;

		cin >> choice;

		if (cash >= 100 && choice == 1)
		{
			cout << "購買完成!感謝惠顧" << endl;
			cash -= 100;
		}
		else if (cash >= 2000 && choice == 2)
		{
			cout << "購買完成!感謝惠顧" << endl;
			cash -= 2000;
		}
		else if (choice == 3)
		{
			cout << "感謝惠顧!!" << endl;
			break;
		}
		else if (choice != 1 && choice != 2 && choice != 3) cout << "你在幹嘛??" << endl << endl;
		else cout << "餘額不足,無法購買!!" << endl;

	}



	return 0;
}
*/