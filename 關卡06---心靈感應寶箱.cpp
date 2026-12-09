/*【心靈感應寶箱】 (The Mind Reader)
透過「二分搜尋」的直覺，猜出 1 ~ 100 之間的密碼。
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
	srand(time(0));
	int answer = rand() % 100 + 1;;
	int count = 0;
	int guess = 0;

	while (1)
	{
		cout << "輸入一個數字:";
		cin >> guess;

		if (guess > answer) cout << "太大了!再猜一次";
		else if (guess < answer) cout << "太小了!再猜一次";
		else
		{
			cout << "bingo!恭喜猜中了";
			break;
		}
		count++;
	}
	cout << "總共用了" << count << "次" << endl;

	return 0;
}
*/