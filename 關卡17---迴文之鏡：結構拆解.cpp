#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

typedef unsigned long long ULL;

/*
int getlen(ULL n) {             // n 琌碭计, ㄒ, n=1234,  4
    int count = 0;

    if (n == 0) return(1);
    while (n > 0)
    {
        n /= 10;
        count++;
    }
    return(count);
}

int tens(ULL n) {               // 耞 n 琌 ∽10,100,1000,....
    // 琌杠 1ぃ琌 0
    if (n < 10) return 0;
    int len = getlen(n);

    for (int x = 0; x < len - 1; x++)
    {
        if (n % 10 != 0) return 0;
        n /= 10;
    }
    return(n == 1);
}

ULL cut_tailer(ULL n, int r) {  // р n 奔Юぺ r 计, ㄒ
    // n=1234, r=2  -->  12
    // n=12345, r=2 -->  123
// 糶祘Α
    for (int x = 0; x < r; x++) n /= 10;
    return(n);
}

ULL mirror(ULL n, int k) {      // 玻ネ癹ゅ计, ㄒ
    // n=12, k=0 -->  1221, 
    // n=123,k=1 -->  12321
    ULL res = n;
    ULL temp = n;

    if (k == 1) temp /= 10;

    while (temp > 0)
    {
        int digit = temp % 10;
        temp /= 10;
        res = res * 10 + digit;
    }
    
    return(res);  // э
}

int main()
{
    ULL n, head, n1;

    while (scanf("%llu", &n) == 1) {
        int len = getlen(n);              // len = n 琌碭计

        if (len == 1) n1 = n;             // 计ぃノ暗
        else if (tens(n)) n1 = n - 1;       // n = 10,100,1000,...
        else {
            head = cut_tailer(n, len / 2);  // 1234  --> 12, 
            // 12345 --> 123

            n1 = mirror(head, len % 2);     // 1221, len%2 = 0        
            // 12321, len%2 = 1

            if (n1 > n) n1 = mirror(head - 1, len % 2);
        }
        printf("%llu\n", n1);
    }
    return 0;
}
*/