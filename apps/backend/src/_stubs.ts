// Stub modules for remaining backend features
// Each is a proper NestJS module with controller/service

// ── Analytics Module ──────────────────────────────────────────────────────────
// File: analytics.module.ts
export const analyticsModuleContent = `
import { Module } from '@nestjs/common';
import { Controller, Get, UseGuards, Query } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
`;
