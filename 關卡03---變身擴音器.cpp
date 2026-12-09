/*變聲擴音器 (The Voice Changer)
你在塔裡撿到一個奇怪的擴音器。
這個擴音器有一種「反骨」的特性：
當你 大聲喊 (大寫)，它會把它變 小聲 (小寫)。
當你 小聲說 (小寫)，它會把它變 大聲 (大寫)。
符號或數字 (如 ! 或 123) 則不受影響。
寫一個程式，輸入一串文字（例如 HeLLo），把它變成 大小寫互換 的樣子（變成 hEllO）。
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
	int temp = 0;//計數


	while (1)
	{
		cout << "請輸入一串文字:";
		cin >> word;
		cout << endl;
		
		while (word[temp] != '\0') temp++;

		
			
				for (int i = 0; i < temp; i++)
				{
					if (word[i] >= 'A' && word[i] <= 'Z') word[i] = word[i] + ('a' - 'A');
					else if (word[i] >= 'a' && word[i] <= 'z') word[i] = word[i] - ('a' - 'A');

				}
				cout << word << endl;
				break;
	}
	



	return 0;
}
*/