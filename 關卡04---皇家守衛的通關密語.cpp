/*皇家守衛的通關密語 (The Royal Password)
你是皇家寶庫的守門人。
國王下令，只有「強度足夠」的口令才能開啟大門。
一個合格的強密碼，必須 同時滿足 以下 4 個條件：
1.長度夠長：至少要有 8 個字。
2.要有大寫：至少包含一個 A~Z。
3.要有小寫：至少包含一個 a~z。
4.要有數字：至少包含一個 0~9。
寫一個程式，讓使用者輸入密碼，然後告訴他：「✅ 通過」或是 「❌ 失敗 (太弱了)」。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	char password[100];
	int has_upper ; // 假設沒大寫
	int has_lower; // 假設沒小寫
	int has_num;  // 假設沒數字
	int temp;

	while (1)
	{
		cout << "請輸入密碼:";
		cin >> password;
		cout << endl;

		has_upper = 0;
		has_lower = 0;
		has_num = 0;
		temp = 0;

		while (password[temp] != '\0') temp++;

		if(temp < 8)
		{
			cout << "密碼太短,請重新輸入" << endl;
			continue;
		}

		for (int i = 0; i < temp; i++)
		{
		    if (password[i] >= 'A' && password[i] <= 'Z') has_upper = 1;
			else if (password[i] >= 'a' && password[i] <= 'z') has_lower = 1;
			else if (password[i] >= '0' && password[i] <= '9') has_num = 1;
		}

		if (has_upper + has_lower + has_num == 3 && temp >= 8)
		{
			cout << "通過!" << endl;
			break;
		}
		else cout << "密碼太弱,請重新輸入" << endl;
		
	}

	return 0;
}
*/