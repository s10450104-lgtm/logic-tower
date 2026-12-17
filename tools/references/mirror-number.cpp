#include <stdio.h>
#include <stdlib.h>

typedef unsigned long long ULL;

int getlen(ULL n) {             // n 是幾位數, 例如 n=1234, 回傳 4
	int count = 0;

	if (n == 0) return(1);
	while (n > 0)
	{
		n /= 10;
		count++;
	}
	return(count);
}

ULL tens(ULL n) {               // 判斷 n 是否為 10,100,1000,...
	if (n < 10) return 0;
	int len = getlen(n);

	for (int x = 0; x < len - 1; x++)
	{
		if (n % 10 != 0) return 0;
		n /= 10;
	}
	return(n == 1);
}

ULL cut_tailer(ULL n, int r) {  // 把 n 的尾巴 r 位去掉
	for (int x = 0; x < r; x++) n /= 10;
	return(n);
}

ULL mirror(ULL n, int k) {      // 產生迴文數
	ULL res = n;
	ULL temp = n;

	if (k == 1) temp /= 10;

	while (temp > 0)
	{
		int digit = temp % 10;
		temp /= 10;
		res = res * 10 + digit;
	}

	return(res);
}

int main()
{
	ULL n, head, n1;

	while (scanf("%llu", &n) == 1)
	{
		int len = getlen(n);

		if (len == 1) n1 = n;
		else if (tens(n)) n1 = n - 1;
		else
		{
			head = cut_tailer(n, len / 2);
			n1 = mirror(head, len % 2);

			if (n1 > n) n1 = mirror(head - 1, len % 2);
		}

		printf("%llu\n", n1);
	}

	return 0;
}
