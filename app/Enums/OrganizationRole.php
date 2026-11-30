<?php

namespace App\Enums;

enum OrganizationRole: string
{
    case Administrator = 'administrator';
    case WeatherAnalyst = 'weather_analyst';
    case Researcher = 'researcher';
    case Viewer = 'viewer';
}
