-- CreateTable
CREATE TABLE "Phones" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "Phones_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Phones" ADD CONSTRAINT "Phones_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
